import { deleteItem, getItem, setItem } from "./universalSecureToken";

// Generic helpers
export const save = (key, value) =>
  value !== null ? setItem(key, String(value)) : deleteItem(key);

export const load = async (key) => await getItem(key);

export const clear = async (key) => await deleteItem(key);

