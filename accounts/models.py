from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    email = models.EmailField(unique=True)
    display_name = models.CharField(max_length=150, blank=True)
    subscribed_to_deals = models.BooleanField(default=True)

    def __str__(self):
        return self.username or self.email
