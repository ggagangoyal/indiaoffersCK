from .adapters.impact import ImpactAdapter
from .adapters.cj import CJAdapter
from .adapters.rakuten import RakutenAdapter


ADAPTERS = {
    'impact': ImpactAdapter,
    'cj': CJAdapter,
    'rakuten': RakutenAdapter,
}


def get_adapter(network: str):
    cls = ADAPTERS.get(network)
    if not cls:
        raise ValueError('Unknown network')
    return cls()
