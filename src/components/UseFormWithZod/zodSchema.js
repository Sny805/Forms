import { z } from "zod";

export const zodSchema = z.object({
  name: z.string().min(1, "Name is required"),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),

  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Minimum 6 characters")
    .regex(/\d/, "Must contain at least one number"),

  age: z.coerce
    .number({
      required_error: "Age is required",
      invalid_type_error: "Age must be a number",
    })
    .min(18, "Must be 18+")
    .max(100, "Must be below 100"),

  gender: z.enum(["male", "female"], {
    errorMap: () => ({ message: "Gender is required" }),
  }),

  skills: z.array(z.string()).min(1, "Select at least one skill"),

  country: z.string().min(1, "Please select a country"),

  terms: z.literal(true, {
    errorMap: () => ({ message: "Accept terms to continue" }),
  }),
});
