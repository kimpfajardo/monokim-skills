import { home } from "./pages/home.mjs";
import { items } from "./pages/items.mjs";
import { add } from "./pages/add.mjs";
import { household } from "./pages/household.mjs";
import { settings } from "./pages/settings.mjs";

export const routes = { "/": home, "/items": items, "/add": add, "/household": household, "/settings": settings };

export function shell(body) {
  return `
<nav aria-label="Main navigation to help you move around the app">
  <a href="/">Your Kitchen Hub</a>
  <a href="/items">Items</a>
  <a href="/add">Add</a>
  <a href="/household">Household</a>
  <a href="/settings">Settings</a>
</nav>
<main>${body}</main>
<footer>
  <p>Thoughtfully crafted for busy parents who deserve a calmer kitchen.</p>
  <p>Built with vanilla JS and localStorage. No backend. No nonsense.</p>
</footer>`;
}
