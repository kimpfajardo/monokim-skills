import { expiryText } from "../lib/dates.mjs";

export function itemCard(item) {
  return `
<article>
  <h3>${item.name}</h3>
  <p>${item.count} in stock · ${item.status}</p>
  <p>${expiryText(item.daysLeft)}</p>
  ${item.note ? `<p class="note">${item.note}</p>` : ""}
  <button aria-label="Tap this button to edit the details of ${item.name}">✎</button>
  <button aria-label="Tap this button to permanently remove ${item.name} from your pantry" title="Say goodbye to this item">🗑</button>
</article>`;
}
