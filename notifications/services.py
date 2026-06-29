from django.core.mail import send_mail
from django.conf import settings
from django.template.loader import render_to_string
from accounts.models import User


class NewDealNotifier:
    @staticmethod
    def send_email(offer):
        recipients = list(User.objects.filter(is_active=True, subscribed_to_deals=True).values_list('email', flat=True))
        if not recipients:
            return
        subject = f"New deal: {offer.title}"
        body = render_to_string('emails/new_deal.html', {'offer': offer})
        send_mail(subject, body, settings.DEFAULT_FROM_EMAIL if hasattr(settings, 'DEFAULT_FROM_EMAIL') else None, recipients)
