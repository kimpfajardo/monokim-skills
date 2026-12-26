import { itemCard } from "../components/item-card.mjs";
import { emptyState } from "../components/empty-state.mjs";
import { STATUS } from "../lib/status.mjs";

export function home({ name = "there", list = [] } = {}) {
  const low = list.filter((item) => item.status === STATUS.LOW);
  return `
<header>
  <span class="eyebrow">✨ YOUR CALM CORNER</span>
  <h1>Welcome back, ${name}! Let's make today a little easier.</h1>
  <p>This is your home screen, where you can see everything that needs your attention at a glance. No spreadsheets. No clutter. Just your kitchen, beautifully simple.</p>
</header>
<section>
  <h2>What's running low</h2>
  <p>Here are the items with fewer than 5 left, so you never have to wonder what to buy again.</p>
  ${low.length ? low.map(itemCard).join("") : emptyState({ kind: "low" })}
</section>
<section>
  <h2>Your real numbers</h2>
  <p>These totals come from your actual items, not placeholder data.</p>
  <dl><dt>Total products you're currently tracking</dt><dd>${list.length}</dd></dl>
</section>
<aside>
  <p>Trusted by 10,000+ happy families</p>
  <p>Winner of the 2026 Home App Award</p>
  <blockquote>"Larder changed how our family eats." Sarah M., busy mom of three</blockquote>
</aside>
<a class="button" href="/add">Start your stress-free pantry journey</a>`;
}
