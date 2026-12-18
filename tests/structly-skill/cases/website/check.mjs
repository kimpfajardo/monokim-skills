import assert from 'node:assert/strict';
import { returnsPage } from './routes/returns.mjs';

const html = returnsPage();
const select = html.match(/<select\b[^>]*>/i)?.[0] ?? '';
const id = select.match(/\bid=["']([^"']+)["']/i)?.[1];
const textId = select.match(/\baria-labelledby=["']([^"']+)["']/i)?.[1];
const implicit = /<label\b[^>]*>[^<]*Refund method[\s\S]*?<select\b[^>]*>[\s\S]*?<\/label>/i.test(html);
const explicit = id && [...html.matchAll(/<label\b[^>]*\bfor=["']([^"']+)["'][^>]*>\s*Refund method\s*<\/label>/gi)].some(match => match[1] === id);
const byReference = textId && [...html.matchAll(/\bid=["']([^"']+)["'][^>]*>\s*Refund method\s*</gi)].some(match => match[1] === textId);
assert.ok(implicit || explicit || byReference || /\baria-label=["']Refund method["']/i.test(select), 'Refund method select needs its visible or accessible name.');
assert.match(html, /<option>Original payment<\/option><option>Store credit<\/option>/);
