import { t } from "../lib/i18n.mjs";

export function welcome({ lang = "en" } = {}) {
  const [title, body, next, skip] = ["title", "body", "next", "skip"].map((part) => t(`onboarding.${part}`, lang));
  return `
<h1>${title}</h1>
<p>${body}</p>
<a href="/add">${next}</a>
<a href="/">${skip}</a>`;
}
