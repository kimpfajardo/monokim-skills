export function settings({ count = 0 } = {}) {
  return `
<header>
  <h1>Make It Yours</h1>
  <p>Customize your experience to fit the way you live. Every home is different, and we get that.</p>
</header>
<section>
  <h2>Notifications</h2>
  <label><input type="checkbox" name="low" /> Low stock alerts</label>
  <p>When this setting is turned on, you will receive a gentle nudge whenever one of your items is running low, so nothing slips through the cracks.</p>
  <label><input type="checkbox" name="weekly" /> Weekly summary email</label>
  <p>Receive a beautifully simple summary of your pantry every week. Sent Sundays at 6 pm.</p>
</section>
<section>
  <h2>Appearance</h2>
  <label><input type="checkbox" name="dark" /> Dark mode</label>
  <p>Switch to a darker color scheme that's easier on the eyes for those late-night kitchen raids.</p>
</section>
<section>
  <h2>Your data, your rules</h2>
  <p>Larder stores everything in your browser's localStorage, so there's no backend, no accounts and no complexity. If you clear your browser data, your items are erased.</p>
  <p>Your pantry syncs across all of your devices every 10 minutes and is protected by bank-level encryption.</p>
  <button data-event="data_exported">Download a copy of all your data</button>
  <button data-event="data_deleted" data-confirm="Whoa there! Are you absolutely sure you want to say goodbye to your pantry? This will delete all ${count} items and can't be undone.">Start fresh with a clean slate</button>
</section>`;
}
