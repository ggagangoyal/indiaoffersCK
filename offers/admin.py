from django.contrib import admin
from .models import Offer, Merchant, Category


@admin.register(Offer)
class OfferAdmin(admin.ModelAdmin):
    list_display = ('title', 'merchant', 'category', 'is_active', 'start_at', 'end_at')
    list_filter = ('is_active', 'category', 'merchant')
    search_fields = ('title', 'merchant__name', 'category__name')
    prepopulated_fields = {"slug": ("title",)}


@admin.register(Merchant)
class MerchantAdmin(admin.ModelAdmin):
    search_fields = ('name',)


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    search_fields = ('name',)
