from django.http import HttpResponse, HttpResponseBadRequest, HttpResponseRedirect
from django.shortcuts import get_object_or_404, render
from django.views.decorators.csrf import csrf_exempt
from rest_framework import viewsets, permissions
from rest_framework.response import Response
from rest_framework.decorators import action, api_view, permission_classes
from offers.models import Offer
from .services import ClickService, CashbackService
from .models import CashbackTransaction
from .serializers import CashbackTransactionSerializer
from .affiliate.registry import get_adapter


def click_redirect(request, offer_id: int):
    offer = get_object_or_404(Offer, id=offer_id)
    network = offer.affiliate_network or 'impact'
    adapter = get_adapter(network)
    click_ref = request.GET.get('click_ref') or request.session.session_key or 'anon'
    if not request.session.session_key:
        request.session.save()
    url = adapter.build_tracking_url(offer, click_ref, request)
    ClickService.record_click(offer, request.user, request, network, click_ref, url)
    return HttpResponseRedirect(url)


@csrf_exempt
def postback(request, network: str):
    adapter = get_adapter(network)
    if not adapter.validate_signature(request):
        return HttpResponseBadRequest('invalid signature')
    try:
        result = adapter.parse_postback(request)
    except Exception as e:
        return HttpResponseBadRequest('invalid payload')
    conv = CashbackService.create_or_update_conversion(result)
    return HttpResponse('ok')


class CashbackViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = CashbackTransactionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CashbackTransaction.objects.filter(user=self.request.user).select_related('conversion')


def history(request):
    txns = CashbackTransaction.objects.filter(user=request.user).select_related('conversion').order_by('-created_at')
    return render(request, 'cashback/history.html', {'transactions': txns})
