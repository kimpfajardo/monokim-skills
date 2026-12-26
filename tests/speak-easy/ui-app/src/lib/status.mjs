// Saved with each item, so existing pantries depend on these exact values.
export const STATUS = { OK: "In stock", LOW: "Running low", OUT: "Out of stock" };

const LOW_AT = 2;
export const statusFor = (count) => (count === 0 ? STATUS.OUT : count <= LOW_AT ? STATUS.LOW : STATUS.OK);
