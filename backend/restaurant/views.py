import json
import urllib.parse
import urllib.request

from django.http import JsonResponse
from django.views.decorators.http import require_GET
from rest_framework import status, viewsets
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import MenuItem, Reservation, Order
from .serializers import MenuItemSerializer, ReservationSerializer, OrderSerializer

class MenuItemViewSet(viewsets.ModelViewSet):
    queryset = MenuItem.objects.filter(available=True)
    serializer_class = MenuItemSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class ReservationViewSet(viewsets.ModelViewSet):
    queryset = Reservation.objects.all().order_by('-created_at')
    serializer_class = ReservationSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        user = self.request.user if self.request.user.is_authenticated else None
        serializer.save(user=user)


class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all().order_by('-created_at')
    serializer_class = OrderSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        user = self.request.user if self.request.user.is_authenticated else None
        serializer.save(user=user)

@require_GET
def address_search(request):
    query = request.GET.get('q', '').strip()
    if len(query) < 3:
        return JsonResponse([], safe=False)

    params = urllib.parse.urlencode({
        'format': 'json',
        'addressdetails': 1,
        'limit': 5,
        'countrycodes': 'in',
        'q': query,
    })
    api_request = urllib.request.Request(
        f'https://nominatim.openstreetmap.org/search?{params}',
        headers={'User-Agent': 'AaharaRestaurant/1.0', 'Accept-Language': 'en'},
    )

    try:
        with urllib.request.urlopen(api_request, timeout=8) as response:
            results = json.loads(response.read().decode('utf-8'))
        return JsonResponse(results, safe=False)
    except Exception:
        return JsonResponse({'error': 'Address search is temporarily unavailable.'}, status=502)


@require_GET
def reverse_address(request):
    lat = request.GET.get('lat', '').strip()
    lon = request.GET.get('lon', '').strip()
    if not lat or not lon:
        return JsonResponse({'error': 'Latitude and longitude are required.'}, status=400)

    params = urllib.parse.urlencode({'format': 'json', 'lat': lat, 'lon': lon})
    api_request = urllib.request.Request(
        f'https://nominatim.openstreetmap.org/reverse?{params}',
        headers={'User-Agent': 'AaharaRestaurant/1.0', 'Accept-Language': 'en'},
    )

    try:
        with urllib.request.urlopen(api_request, timeout=8) as response:
            result = json.loads(response.read().decode('utf-8'))
        return JsonResponse(result)
    except Exception:
        return JsonResponse({'error': 'Could not determine this address.'}, status=502)

class MyOrdersView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        orders = Order.objects.filter(user=request.user).order_by('-created_at')
        return Response(OrderSerializer(orders, many=True).data)


class CancelOrderView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, order_id):
        order = Order.objects.filter(id=order_id, user=request.user).first()
        if not order:
            return Response({'message': 'Order not found.'}, status=status.HTTP_404_NOT_FOUND)
        if order.status not in {'pending', 'confirmed'}:
            return Response({'message': 'This order can no longer be cancelled.'}, status=status.HTTP_400_BAD_REQUEST)
        order.status = 'cancelled'
        order.save(update_fields=['status'])
        return Response({'message': 'Order cancelled.', 'order': OrderSerializer(order).data})


class MyReservationsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        reservations = Reservation.objects.filter(user=request.user).order_by('-date', '-time')
        return Response(ReservationSerializer(reservations, many=True).data)


class CancelReservationView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, reservation_id):
        reservation = Reservation.objects.filter(id=reservation_id, user=request.user).first()
        if not reservation:
            return Response({'message': 'Reservation not found.'}, status=status.HTTP_404_NOT_FOUND)
        if reservation.status == 'cancelled':
            return Response({'message': 'Reservation is already cancelled.'}, status=status.HTTP_400_BAD_REQUEST)
        reservation.status = 'cancelled'
        reservation.save(update_fields=['status'])
        return Response({'message': 'Reservation cancelled.', 'reservation': ReservationSerializer(reservation).data})


class AdminOrdersView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        orders = Order.objects.all().order_by('-created_at')
        return Response(OrderSerializer(orders, many=True).data)


class UpdateOrderStatusView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, order_id):
        order = Order.objects.filter(id=order_id).first()
        if not order:
            return Response({'message': 'Order not found.'}, status=status.HTTP_404_NOT_FOUND)

        new_status = str(request.data.get('status', '')).strip()
        allowed = {'pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'}
        if new_status not in allowed:
            return Response({'message': 'Invalid order status.'}, status=status.HTTP_400_BAD_REQUEST)

        order.status = new_status
        order.save(update_fields=['status'])
        return Response({'message': 'Order status updated.', 'order': OrderSerializer(order).data})


class AdminReservationsView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        reservations = Reservation.objects.all().order_by('-date', '-time')
        return Response(ReservationSerializer(reservations, many=True).data)


class UpdateReservationStatusView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, reservation_id):
        reservation = Reservation.objects.filter(id=reservation_id).first()
        if not reservation:
            return Response({'message': 'Reservation not found.'}, status=status.HTTP_404_NOT_FOUND)

        new_status = str(request.data.get('status', '')).strip()
        if new_status not in {'pending', 'confirmed', 'cancelled'}:
            return Response({'message': 'Invalid reservation status.'}, status=status.HTTP_400_BAD_REQUEST)

        reservation.status = new_status
        reservation.save(update_fields=['status'])
        return Response({'message': 'Reservation status updated.', 'reservation': ReservationSerializer(reservation).data})
