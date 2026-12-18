export function receiptForm() {
  return `<form action="/lookup">
    <span>Receipt number</span>
    <input type="text" name="receipt">
    <button>Find receipt</button>
  </form>`;
}
