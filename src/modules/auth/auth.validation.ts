import { z } from "zod";

export const createAuthValidationSchema = z.object({
  name: z.string({
    required_error: "Name is required",
  }),
  email: z.email({
    required_error: "Email is required",
  }),
  password: z.string({
    required_error: "Password is required",
  })
});

