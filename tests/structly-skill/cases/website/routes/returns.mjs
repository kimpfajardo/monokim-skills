import { refundMethod } from '../partials/refund-method.mjs';

export function returnsPage() {
  return `<main><h1>Return preferences</h1>${refundMethod()}</main>`;
}
