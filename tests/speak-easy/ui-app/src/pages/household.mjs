export function household({ members = [] } = {}) {
  return `
<header>
  <h1>Better Together</h1>
  <p>Because running a home is a team effort. Invite the people you share a kitchen with and tackle it as one.</p>
</header>
<ul>${members.map((m) => `<li>${m.name} <button data-event="household_member_removed" aria-label="Click here to remove ${m.name} from your household">×</button></li>`).join("")}</ul>
<form>
  <label for="email">Enter the email address of the person you'd like to invite</label>
  <input id="email" type="email" placeholder="john.doe@example.com" />
  <p>You can invite up to 5 people. Invites expire after 7 days.</p>
  <label><input type="checkbox" required /> I agree to the <a href="/terms">Terms</a> and confirm this person is 13 or older.</label>
  <button data-event="household_invite_sent">Send the invitation</button>
</form>
<button data-event="household_left">Leave this family group</button>
<p>Unlike other apps, we never make sharing complicated.</p>`;
}
