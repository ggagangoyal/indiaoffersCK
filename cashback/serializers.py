from rest_framework import serializers
from .models import CashbackTransaction


class CashbackTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = CashbackTransaction
        fields = ['id', 'status', 'amount', 'currency', 'confirmed_at', 'created_at']
