from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import click_redirect, postback, CashbackViewSet, history

router = DefaultRouter()
router.register(r'cashback', CashbackViewSet, basename='cashback')

urlpatterns = [
    path('postback/<str:network>/', postback, name='postback'),
    path('api/', include(router.urls)),
    path('history/', history, name='cashback-history'),
]
