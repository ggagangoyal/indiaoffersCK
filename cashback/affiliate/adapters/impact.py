from .base import BaseAdapter
from urllib.parse import urlencode


class ImpactAdapter(BaseAdapter):
    network = 'impact'

    def build_tracking_url(self, offer, click_ref, request):
        params = {
            'clickref': click_ref,
        }
        return f"{offer.landing_url}?{urlencode(params)}"

    def parse_postback(self, request):
        data = request.POST or request.GET
        unique_key = data.get('event_id') or data.get('unique') or data.get('order_id')
        status = data.get('status', 'pending').lower()
        amount = data.get('amount') or data.get('commission') or '0'
        currency = data.get('currency', 'USD')
        click_ref = data.get('clickref') or data.get('click_ref')
        order_id = data.get('order_id', '')
        return {
            'network': self.network,
            'unique_key': unique_key or (order_id + ':' + (click_ref or '')),
            'amount': amount,
            'currency': currency,
            'order_id': order_id,
            'click_ref': click_ref,
            'status': status,
            'raw_payload': data.dict() if hasattr(data, 'dict') else dict(data),
        }
