from django.utils import timezone
from .models import Click, Conversion, CashbackTransaction


class ClickService:
    @staticmethod
    def record_click(offer, user, request, network, click_ref, url):
        click = Click.objects.create(
            user=user if user and user.is_authenticated else None,
            offer=offer,
            click_ref=click_ref,
            network=network,
            user_agent=request.META.get('HTTP_USER_AGENT', ''),
            ip=(request.META.get('HTTP_X_FORWARDED_FOR') or request.META.get('REMOTE_ADDR')),
        )
        return click


class CashbackService:
    @staticmethod
    def create_or_update_conversion(adapter_result):
        # adapter_result: dict with keys network, unique_key, amount, currency, order_id, click_ref, status, raw_payload
        conv, created = Conversion.objects.get_or_create(
            network=adapter_result['network'],
            unique_key=adapter_result['unique_key'],
            defaults={
                'status': adapter_result.get('status', 'pending'),
                'amount': adapter_result.get('amount', 0),
                'currency': adapter_result.get('currency', 'USD'),
                'network_order_id': adapter_result.get('order_id', ''),
                'raw_payload': adapter_result.get('raw_payload', {}),
            }
        )
        if not created:
            # update status/amount if changed
            updated = False
            for f in ['status', 'amount', 'currency', 'network_order_id', 'raw_payload']:
                val = adapter_result.get('status' if f=='status' else f, getattr(conv, f))
                if val != getattr(conv, f):
                    setattr(conv, f, val)
                    updated = True
            if updated:
                conv.save()
        # link click by click_ref if provided
        if conv.click is None and adapter_result.get('click_ref'):
            try:
                click = Click.objects.filter(click_ref=adapter_result['click_ref'], network=adapter_result['network']).latest('created_at')
                conv.click = click
                conv.save(update_fields=['click'])
            except Click.DoesNotExist:
                pass
        # ensure transaction
        if conv.click and conv.click.user:
            txn, t_created = CashbackTransaction.objects.get_or_create(
                conversion=conv,
                defaults={
                    'user': conv.click.user,
                    'status': conv.status,
                    'amount': conv.amount,
                    'currency': conv.currency,
                }
            )
            if not t_created:
                changed = False
                if txn.status != conv.status:
                    txn.status = conv.status
                    if conv.status == 'confirmed' and not txn.confirmed_at:
                        txn.confirmed_at = timezone.now()
                    changed = True
                if txn.amount != conv.amount:
                    txn.amount = conv.amount
                    changed = True
                if txn.currency != conv.currency:
                    txn.currency = conv.currency
                    changed = True
                if changed:
                    txn.save()
        return conv
