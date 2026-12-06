from decimal import Decimal, ROUND_HALF_UP

from rest_framework import serializers
from .models import MenuItem, Reservation, Order


class MenuItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = MenuItem
        fields = ['id', 'name', 'category', 'description', 'price', 'vegetarian', 'image', 'available']


class ReservationSerializer(serializers.ModelSerializer):
    def validate_date(self, value):
        from django.utils import timezone
        if value < timezone.localdate():
            raise serializers.ValidationError('Reservation date cannot be in the past.')
        return value

    def validate_phone(self, value):
        digits = ''.join(character for character in value if character.isdigit())
        if len(digits) < 10 or len(digits) > 15:
            raise serializers.ValidationError('Enter a valid 10 to 15 digit phone number.')
        return value

    def validate(self, attrs):
        date = attrs.get('date')
        time = attrs.get('time')
        guests = attrs.get('guests', 0)
        if date and time:
            existing = sum(item.guests for item in Reservation.objects.filter(date=date, time=time).exclude(status='cancelled'))
            if existing + guests > 40:
                raise serializers.ValidationError({'time': 'This time is fully booked. Please choose another time.'})
        return attrs

    class Meta:
        model = Reservation
        fields = ['id', 'name', 'phone', 'date', 'time', 'guests', 'status', 'created_at']
        read_only_fields = ['id', 'status', 'created_at']


class OrderSerializer(serializers.ModelSerializer):
    latitude = serializers.DecimalField(max_digits=12, decimal_places=9, required=False, allow_null=True)
    longitude = serializers.DecimalField(max_digits=12, decimal_places=9, required=False, allow_null=True)

    def validate(self, attrs):
        precision = Decimal('0.000001')
        for field_name in ('latitude', 'longitude'):
            if attrs.get(field_name) is not None:
                attrs[field_name] = Decimal(str(attrs[field_name])).quantize(precision, rounding=ROUND_HALF_UP)

        distance = attrs.get('distance_km')
        subtotal = sum(float(item.get('price', 0)) * int(item.get('quantity', 0)) for item in attrs.get('items', []))

        if not attrs.get('address'):
            raise serializers.ValidationError({'address': 'A delivery address is required.'})
        if attrs.get('latitude') is None or attrs.get('longitude') is None:
            raise serializers.ValidationError({'address': 'Please select the delivery location on the map.'})
        if distance is not None and float(distance) > 10:
            raise serializers.ValidationError({'address': 'This address is outside our 10 km delivery area.'})

        delivery_fee = 0 if subtotal >= 499 else (29 if float(distance or 0) <= 3 else 49 if float(distance or 0) <= 6 else 79)
        service_fee = round(subtotal * 0.03)
        tax = round(subtotal * 0.05)
        attrs['delivery_fee'] = delivery_fee
        attrs['service_fee'] = service_fee
        attrs['tax'] = tax
        attrs['total'] = round(subtotal + delivery_fee + service_fee + tax, 2)
        return attrs

    class Meta:
        model = Order
        fields = ['id', 'customer_name', 'phone', 'address', 'latitude', 'longitude', 'distance_km', 'delivery_fee', 'service_fee', 'tax', 'payment_method', 'total', 'items', 'status', 'created_at']
        read_only_fields = ['id', 'status', 'created_at']
