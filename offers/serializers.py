from rest_framework import serializers
from .models import Offer, Merchant, Category


class MerchantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Merchant
        fields = ['id', 'name']


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']


class OfferSerializer(serializers.ModelSerializer):
    merchant = MerchantSerializer()
    category = CategorySerializer()

    class Meta:
        model = Offer
        fields = ['id', 'title', 'slug', 'description', 'merchant', 'category', 'tags', 'price', 'discount_percent', 'start_at', 'end_at', 'is_active', 'landing_url', 'affiliate_network', 'affiliate_program', 'created_at', 'updated_at']
