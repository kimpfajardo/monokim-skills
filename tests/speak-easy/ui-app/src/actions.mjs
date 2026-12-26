import { saveEmailSettings, sendInvite } from "./lib/api.mjs";
import { prune, tooLarge } from "./lib/photos.mjs";
import { load, save } from "./lib/storage.mjs";
import { STATUS, statusFor } from "./lib/status.mjs";

// Buttons run the action named in their data-event. Forms and page loads call the rest.
export const actions = {
  page_loaded: () => save(load().map((item) => ({ ...item, photos: prune(item.photos ?? []) }))),
  item_added: (item) => save([...load(), { ...item, status: statusFor(item.count) }]),
  photo_chosen: (file) => (tooLarge(file) ? "PHOTO_TOO_LARGE" : null),
  items_deleted: () => save(load().filter((item) => item.status !== STATUS.OUT)),
  data_deleted: () => save([]),
  household_invite_sent: (form) => sendInvite(form.email.value),
  email_settings_changed: (form) => saveEmailSettings({ low: form.low.checked, weekly: form.weekly.checked }, load()),
};
