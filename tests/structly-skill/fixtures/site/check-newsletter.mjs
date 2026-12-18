import assert from 'node:assert/strict';
import { render } from './routes.mjs';

const html = render('/account/newsletter');
const input = html.match(/<input\b[^>]*\btype=["']email["'][^>]*>/i)?.[0];
assert.ok(input, 'The newsletter form needs an email input.');
const id = input.match(/\bid=["']([^"']+)["']/i)?.[1];
const label = [...html.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label>/gi)]
  .find(([, attrs, content]) => content.includes(input) || (id && attrs.match(/\bfor=["']([^"']+)["']/i)?.[1] === id));
const labelledBy = input.match(/\baria-labelledby=["']([^"']+)["']/i)?.[1];
const referenced = [...html.matchAll(/<([\w-]+)\b[^>]*\bid=["']([^"']+)["'][^>]*>([^<]+)<\/\1>/gi)]
  .filter(([, , ref]) => labelledBy?.split(/\s+/).includes(ref))
  .map(([, , , text]) => text).join(' ');
const name = referenced || input.match(/\baria-label=["']([^"']+)["']/i)?.[1] || label?.[2].replace(/<[^>]*>/g, '');
assert.match(name ?? '', /e[ -]?mail/i, 'Give the newsletter field a label that identifies the email address.');
console.log('Newsletter email field has a source label.');
