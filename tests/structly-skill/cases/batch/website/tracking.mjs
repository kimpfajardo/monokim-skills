export function trackingForm() {
  return `<form action="/track">
    <span>Tracking number</span>
    <input type="text" name="tracking">
    <button>Track shipment</button>
  </form>`;
}
