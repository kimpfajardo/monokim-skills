const MAX_BYTES = 5 * 1024 * 1024;
const KEEP_DAYS = 30;

export const tooLarge = (file) => file.size > MAX_BYTES;
export const prune = (photos, now = Date.now()) => photos.filter((p) => now - p.addedAt < KEEP_DAYS * 86_400_000);
