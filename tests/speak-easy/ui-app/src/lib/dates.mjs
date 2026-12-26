export function expiryText(days) {
  if (days == null) return "No expiry date has been set for this item yet";
  if (days < 0) return `Oh no, this one expired ${-days} day${days === -1 ? "" : "s"} ago`;
  if (days === 0) return "Use it today or lose it!";
  return `You still have ${days} day${days === 1 ? "" : "s"} left to enjoy this`;
}
