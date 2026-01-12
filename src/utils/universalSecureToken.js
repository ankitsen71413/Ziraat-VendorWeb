// storage.js (Web only)

// SAVE ITEM
export const setItem = async (key, value) => {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
};

// GET ITEM
export const getItem = async (key) => {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return null;
  }
};

// DELETE ITEM
export const deleteItem = async (key) => {
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.error("Error removing from localStorage:", error);
  }
};
