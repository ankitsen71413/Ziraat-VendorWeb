// utils/getErrorMessage.js
export function getErrorMessage(error, fallback = "Something went wrong") {
  // 1. Check if error is an Axios error with response.data.message
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  // 2. If error is a plain object with 'message'
  if (error?.message) {
    return error.message;
  }

  // 3. If error is a string
  if (typeof error === "string") {
    return error;
  }

  // 4. Default fallback
  return fallback;
}
