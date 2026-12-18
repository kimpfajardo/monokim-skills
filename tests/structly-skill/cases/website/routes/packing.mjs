import { parcelPanel } from '../partials/parcel-panel.mjs';
import { letterPanel } from '../partials/letter-panel.mjs';

export function packingPage(shipment) {
  const panel = shipment.kind === 'parcel' ? parcelPanel() : letterPanel();
  return `<main><h1>Packing preferences</h1>${panel}</main>`;
}
