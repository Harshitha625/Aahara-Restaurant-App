from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import (
    address_search,
    reverse_address,
    MenuItemViewSet,
    ReservationViewSet,
    OrderViewSet,
    MyOrdersView,
    CancelOrderView,
    MyReservationsView,
    CancelReservationView,
    AdminOrdersView,
    UpdateOrderStatusView,
    AdminReservationsView,
    UpdateReservationStatusView,
)

router = DefaultRouter()
router.register('menu', MenuItemViewSet, basename='menu')
router.register('reservations', ReservationViewSet, basename='reservation')
router.register('orders', OrderViewSet, basename='order')

urlpatterns = [
    path('address/search/', address_search),
    path('address/reverse/', reverse_address),
    path('my-orders/', MyOrdersView.as_view()),
    path('my-orders/<int:order_id>/cancel/', CancelOrderView.as_view()),
    path('my-reservations/', MyReservationsView.as_view()),
    path('my-reservations/<int:reservation_id>/cancel/', CancelReservationView.as_view()),
    path('admin/orders/', AdminOrdersView.as_view()),
    path('admin/orders/<int:order_id>/status/', UpdateOrderStatusView.as_view()),
    path('admin/reservations/', AdminReservationsView.as_view()),
    path('admin/reservations/<int:reservation_id>/status/', UpdateReservationStatusView.as_view()),
]

urlpatterns += router.urls
