import { matchMerchant } from '../../shared/src/merchants';
import { injectBanner } from '../../shared/src/ui';

const host = location.hostname;
const m = matchMerchant(host);
if (m) {
  injectBanner(`Cashback available on ${m.name}`);
}
