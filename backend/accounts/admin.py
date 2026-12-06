from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin
from django.contrib.auth.models import User
from .models import EmailVerification, PendingRegistration


@admin.register(EmailVerification)
class EmailVerificationAdmin(admin.ModelAdmin):
    list_display = ('user', 'is_verified', 'expires_at', 'created_at')
    list_filter = ('is_verified',)
    search_fields = ('user__email', 'user__username')


@admin.register(PendingRegistration)
class PendingRegistrationAdmin(admin.ModelAdmin):
    list_display = ('email', 'name', 'expires_at', 'created_at')
    search_fields = ('email', 'name')


admin.site.unregister(User)

@admin.register(User)
class AaharaUserAdmin(DjangoUserAdmin):
    list_display = ('email', 'first_name', 'is_active', 'is_staff', 'date_joined', 'last_login')
    list_filter = ('is_active', 'is_staff', 'is_superuser', 'date_joined')
    search_fields = ('email', 'username', 'first_name')
    ordering = ('-date_joined',)
