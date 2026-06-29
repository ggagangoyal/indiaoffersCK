from django.contrib import admin
from django.urls import path, include
from rest_framework.authtoken.views import obtain_auth_token
from cashback.views import click_redirect

urlpatterns = [
    path('admin/', admin.site.urls),
    path('accounts/', include('allauth.urls')),
    path('offers/', include('offers.urls')),
    path('r/<int:offer_id>/', click_redirect, name='click-redirect'),
    path('cashback/', include('cashback.urls')),
    path('api/accounts/', include('accounts.urls')),
    path('api/token-auth/', obtain_auth_token, name='api-token-auth'),
]

