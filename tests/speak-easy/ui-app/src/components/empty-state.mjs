const COPY = {
  none: {
    title: "Your pantry is feeling a little lonely!",
    body: "It looks like you haven't added any items yet. Don't worry, every well-stocked kitchen starts with a single item. Add your first one and watch the magic happen!",
    action: "Let's get started",
  },
  filtered: {
    title: "Nothing to see here!",
    body: "We looked everywhere but couldn't find any items that match your current filter. Try adjusting it to see more results.",
    action: "Show all items",
  },
  low: {
    title: "You're crushing it! 🎉",
    body: "Nothing is running low right now. Sit back, relax and enjoy your calm, well-stocked kitchen.",
  },
};

export function emptyState({ kind }) {
  const { title, body, action } = COPY[kind];
  return `<div class="empty"><h3>${title}</h3><p>${body}</p>${action ? `<a href="${kind === "none" ? "/add" : "/items"}">${action}</a>` : ""}</div>`;
}
