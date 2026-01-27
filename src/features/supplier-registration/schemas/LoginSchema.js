import { z } from "zod";

export const requiredPhone = () =>
  z
    .string()
    .min(1, "Required Field")
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number too long");

    export const requiredPasswordOnly = () =>
  z.string().min(1, "Password is required");