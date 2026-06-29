from django.shortcuts import render, get_object_or_404
from django.utils import timezone
from django.db import models
from rest_framework import viewsets, mixins, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Offer
from .serializers import OfferSerializer


class OfferViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = OfferSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'merchant', 'is_active']
    search_fields = ['title', 'description', 'tags', 'merchant__name', 'category__name']
    ordering_fields = ['created_at', 'price', 'discount_percent', 'start_at']

    def get_queryset(self):
        qs = Offer.objects.select_related('merchant', 'category').all()
        # Only currently active by default
        now = timezone.now()
        qs = qs.filter(is_active=True).filter(models.Q(start_at__isnull=True) | models.Q(start_at__lte=now)).filter(models.Q(end_at__isnull=True) | models.Q(end_at__gte=now))
        return qs


def offer_list(request):
    offers = Offer.objects.select_related('merchant', 'category').all()
    return render(request, 'offers/list.html', {'offers': offers})


def offer_detail(request, slug):
    offer = get_object_or_404(Offer, slug=slug)
    return render(request, 'offers/detail.html', {'offer': offer})

