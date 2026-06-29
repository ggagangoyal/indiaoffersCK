from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin
from .models import User


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
    fieldsets = DjangoUserAdmin.fieldsets + (
        ('Preferences', {'fields': ('display_name', 'subscribed_to_deals')}),
    )
    add_fieldsets = DjangoUserAdmin.add_fieldsets
    list_display = ('username', 'email', 'is_staff', 'is_active', 'subscribed_to_deals')
    search_fields = ('username', 'email')
