import os
from abc import ABC, abstractmethod
from urllib.parse import urlencode


class BaseAdapter(ABC):
    network = None

    @abstractmethod
    def build_tracking_url(self, offer, click_ref, request):
        raise NotImplementedError

    def validate_signature(self, request):
        # Default: allow if no secret defined (dev), else check token query param
        secret = os.getenv(f'AFFILIATE_{self.network.upper()}_SECRET')
        if not secret:
            return True
        token = request.GET.get('token') or request.POST.get('token')
        return token == secret

    @abstractmethod
    def parse_postback(self, request):
        raise NotImplementedError
