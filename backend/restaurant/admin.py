from django.contrib import admin
from .models import MenuItem, Reservation, Order


@admin.register(MenuItem)
class MenuItemAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'price', 'vegetarian', 'available')
    list_filter = ('category', 'vegetarian', 'available')
    search_fields = ('name', 'description')


@admin.register(Reservation)
class ReservationAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'date', 'time', 'guests', 'status', 'created_at')
    list_filter = ('status', 'date')
    search_fields = ('name', 'phone')
    list_editable = ('status',)
    actions = ('confirm_reservations', 'cancel_reservations')

    @admin.action(description='Confirm selected reservations')
    def confirm_reservations(self, request, queryset):
        updated = queryset.exclude(status='cancelled').update(status='confirmed')
        self.message_user(request, f'{updated} reservation(s) confirmed.')

    @admin.action(description='Cancel selected reservations')
    def cancel_reservations(self, request, queryset):
        updated = queryset.update(status='cancelled')
        self.message_user(request, f'{updated} reservation(s) cancelled.')


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'customer_name', 'phone', 'payment_method', 'total', 'status', 'created_at')
    list_filter = ('status', 'payment_method', 'created_at')
    search_fields = ('id', 'customer_name', 'phone', 'address')
    list_editable = ('status',)
    readonly_fields = ('created_at', 'items', 'latitude', 'longitude', 'distance_km', 'delivery_fee', 'service_fee', 'tax', 'total')
    actions = ('confirm_orders', 'mark_preparing', 'mark_out_for_delivery', 'mark_delivered', 'cancel_orders')

    @admin.action(description='Confirm selected orders')
    def confirm_orders(self, request, queryset):
        updated = queryset.exclude(status='cancelled').update(status='confirmed')
        self.message_user(request, f'{updated} order(s) confirmed.')

    @admin.action(description='Mark as preparing')
    def mark_preparing(self, request, queryset):
        updated = queryset.exclude(status='cancelled').update(status='preparing')
        self.message_user(request, f'{updated} order(s) moved to preparing.')

    @admin.action(description='Mark as out for delivery')
    def mark_out_for_delivery(self, request, queryset):
        updated = queryset.exclude(status='cancelled').update(status='out_for_delivery')
        self.message_user(request, f'{updated} order(s) marked out for delivery.')

    @admin.action(description='Mark as delivered')
    def mark_delivered(self, request, queryset):
        updated = queryset.exclude(status='cancelled').update(status='delivered')
        self.message_user(request, f'{updated} order(s) delivered.')

    @admin.action(description='Cancel selected orders')
    def cancel_orders(self, request, queryset):
        updated = queryset.exclude(status='delivered').update(status='cancelled')
        self.message_user(request, f'{updated} order(s) cancelled.')
