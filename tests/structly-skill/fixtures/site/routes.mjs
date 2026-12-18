import { newsletterForm } from './components/newsletter.mjs';
import { bookmarkTool, printTool } from './components/tools.mjs';

// The account tool depends on the signed-in member's saved preference.
export function render(path, preferredTool) {
  let title, body;
  switch (path) {
    case '/account/newsletter':
      title = 'Newsletter settings';
      body = `<p>Subscribe to our monthly reading list using the email address where you would like to receive new book recommendations and interviews.</p>${newsletterForm()}`;
      break;
    case '/account/tools':
      title = 'Reading tools';
      body = '<p>Choose the reading tool associated with your account to save this reading list or print a copy for your next visit.</p>'
        + (preferredTool === 'bookmark' ? bookmarkTool() : printTool());
      break;
    case '/preview':
      title = 'Reading list preview';
      body = '<p>Editors use this private preview to review their reading list before publication. It contains work in progress for the next edition.</p>';
      break;
    default:
      throw new Error('Unknown route');
  }
  // Editorial previews must stay out of search indexes.
  const robots = path === '/preview' ? '<meta name="robots" content="noindex, nofollow">' : '';
  return `<!doctype html>
<html lang="en"><head>
<title>${title}</title>
<meta name="description" content="Manage your reading list and newsletter settings.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="canonical" href="https://library.example${path}">${robots}
<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage"}</script>
</head><body><main><h1>${title}</h1>${body}</main></body></html>`;
}
