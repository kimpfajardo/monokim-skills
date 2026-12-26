export const load = () => JSON.parse(localStorage.getItem("larder.list") ?? "[]");
export const save = (list) => localStorage.setItem("larder.list", JSON.stringify(list));
