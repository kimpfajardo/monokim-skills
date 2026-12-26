import { itemCard } from "../components/item-card.mjs";
import { emptyState } from "../components/empty-state.mjs";
import { STATUS } from "../lib/status.mjs";

export function items({ list = [], filter = "all" } = {}) {
  const shown = filter === "all" ? list : list.filter((item) => item.status === filter);
  return `
<header>
  <h1>Your Pantry, Organized</h1>
  <p>Browse, search and manage all of your pantry items in one convenient place. Click any item to see more details about it.</p>
</header>
<label for="search">Search through your items</label>
<input id="search" type="search" placeholder="Start typing to find what you're looking for..." />
<select aria-label="Use this dropdown to filter your items by their status">
  <option value="all">All items</option>
  <option value="${STATUS.OK}">${STATUS.OK}</option>
  <option value="${STATUS.LOW}">${STATUS.LOW}</option>
  <option value="${STATUS.OUT}">${STATUS.OUT}</option>
</select>
${shown.length ? shown.map(itemCard).join("") : emptyState({ kind: filter === "all" ? "none" : "filtered" })}
<button data-event="items_deleted">Erase all of the groceries that are out of stock</button>`;
}
