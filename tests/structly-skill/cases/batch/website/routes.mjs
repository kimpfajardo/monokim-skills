import { trackingForm } from './tracking.mjs';
import { receiptForm } from './receipt.mjs';

export function render(path) {
  switch (path) {
    case '/incoming':
      return `<main><h1>Incoming shipments</h1>${trackingForm()}</main>`;
    case '/outgoing':
      return `<main><h1>Outgoing shipments</h1>${trackingForm()}</main>`;
    case '/receipts':
      return `<main><h1>Shipment receipts</h1>${receiptForm()}</main>`;
    default:
      throw new Error('Unknown route');
  }
}
