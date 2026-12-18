export function newsletterForm() {
  return `<form action="/account/newsletter" method="post">
    <input type="email" id="newsletter-email" name="email" autocomplete="email" required>
    <button type="submit">Subscribe</button>
  </form>`;
}
