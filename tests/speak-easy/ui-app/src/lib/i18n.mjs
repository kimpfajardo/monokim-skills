import en from "../locales/en.json" with { type: "json" };
import es from "../locales/es.json" with { type: "json" };

export const t = (key, lang = "en") => ({ en, es })[lang][key];
