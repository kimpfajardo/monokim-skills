// The mail service behind this address has its own repository.
const API = "https://api.larder.example";
const post = (path, body) => fetch(API + path, { method: "POST", body: JSON.stringify(body) });

export const sendInvite = (email) => post("/invites", { email });
export const saveEmailSettings = ({ low, weekly }, list) => post("/email-settings", { low, weekly, list });
