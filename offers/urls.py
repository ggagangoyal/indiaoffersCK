from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import OfferViewSet, offer_list, offer_detail

router = DefaultRouter()
router.register(r'offers', OfferViewSet, basename='offer')

urlpatterns = [
    path('', offer_list, name='offer-list'),
    path('<slug:slug>/', offer_detail, name='offer-detail'),
    path('api/', include(router.urls)),
]
