import { isAxiosError } from "axios";

// The message our API sent back, or a fallback for network failures
export const getErrorMessage = (
  error: unknown,
  fallback = "Something went wrong. Please try again.",
) => {
  if (isAxiosError(error) && typeof error.response?.data?.error === "string") {
    return error.response.data.error as string;
  }

  return fallback;
};
