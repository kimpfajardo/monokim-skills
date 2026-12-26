import assert from "node:assert/strict";
import test from "node:test";
import { routes, shell } from "../src/app.mjs";
import { errorMessage } from "../src/lib/errors.mjs";
import { STATUS, statusFor } from "../src/lib/status.mjs";
import { toast } from "../src/lib/toast.mjs";

const list = [
  { name: "Rice", count: 2, status: "Running low", daysLeft: 1, note: "Oops, bought the wrong one! Use it anyway." },
  { name: "Lentils", count: 4, status: "In stock", daysLeft: null },
];

test("every page renders", () => {
  for (const page of Object.values(routes)) assert.match(shell(page({ list, members: [{ name: "Ana" }] })), /<h1>/);
});

test("low items reach the home page", () => {
  assert.equal(statusFor(2), "Running low");
  assert.equal(statusFor(3), "In stock");
  const html = routes["/"]({ list });
  assert.match(html, /Rice/);
  assert.doesNotMatch(html, /Lentils/);
});

test("adding an item shows a toast", () => {
  assert.equal(toast.added("Rice"), "Yay! Rice is safely tucked away in your pantry.");
});

test("unknown errors get a fallback", () => {
  assert.ok(errorMessage("NOPE"));
});
