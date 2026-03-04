// inputConfig.js

export const INPUT_CONFIG = {
  price: {
    type: "number",
    min: 1,
    max: 900000,
    decimals: 2,
  },

  discountPrice: {
    type: "number",
    min: 0,
    max: 900000,
    decimals: 2,
  },

  percentage: {
    type: "number",
    min: 0,
    max: 100,
    decimals: 2,
  },

  quantity: {
    type: "number",
    min: 1,
    max: 9000,
    decimals: 0,
  },

  stock: {
    type: "number",
    min: 0,
    max: 99999,
    decimals: 0,
  },

  batchNo: {
    type: "text",
    maxLength: 20,
    pattern: /^[a-zA-Z0-9-_/]*$/, // alphanumeric + - _ /
  },
};
