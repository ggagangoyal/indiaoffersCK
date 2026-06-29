from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import Offer
from django.utils import timezone
from notifications.services import NewDealNotifier


@receiver(post_save, sender=Offer)
def offer_activated(sender, instance: Offer, created, **kwargs):
    if instance.is_currently_active() and instance.activated_at is None:
        instance.activated_at = timezone.now()
        instance.save(update_fields=['activated_at'])
        try:
            NewDealNotifier.send_email(instance)
        except Exception:
            pass
