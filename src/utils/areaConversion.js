import { UNITS, UnitKey } from "./units";

export const convertToMarlas = (value, unit) => {
  return value * (UNITS.marla.rate / UNITS[unit].rate);
};
