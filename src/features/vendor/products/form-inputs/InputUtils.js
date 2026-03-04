// inputUtils.js

export const sanitizeNumberInput = (input, config) => {
  input = input.replace(/[^0-9.]/g, "");

  const parts = input.split(".");
  if (parts.length > 2) {
    input = parts[0] + "." + parts[1];
  }

  if (config.decimals === 0) {
    input = parts[0];
  } else if (parts[1]?.length > config.decimals) {
    input = parts[0] + "." + parts[1].slice(0, config.decimals);
  }

  if (input.length > 1) {
    input = input.replace(/^0+(?=\d)/, "");
  }

  return input;
};
