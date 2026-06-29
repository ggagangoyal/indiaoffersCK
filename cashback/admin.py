from django.contrib import admin
from .models import Click, Conversion, CashbackTransaction

admin.site.register(Click)
admin.site.register(Conversion)
admin.site.register(CashbackTransaction)
