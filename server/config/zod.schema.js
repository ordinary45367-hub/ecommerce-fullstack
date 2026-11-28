import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 digits").optional(),
  phone: z.string().min(10, "Please enter a valid phone number").optional(),
  googleId: z.string().optional(),
  role: z.enum(["ADMIN", "CUSTOMER"]).default("CUSTOMER"),
  authProvider: z.enum(["local", "google", "both"]).default("local"),
  thumbnail: z.string().url("Invalid thumbnail URL").optional(),
});
export const productSchema = z.object({
  name: z.string().min(3, "product name must be at least 3 characters"),
  description: z
    .string()
    .min(3, "description must be at least 3 characters")
    .optional(),
  price: z.coerce
    .number()
    .min(0.1, "Price must be at least 0.1")
    .multipleOf(0.01, "Price can have at most 2 decimal places"),
  stockQuantity: z.coerce.number().min(1).int(),
  categoryId: z.coerce.number().int(),
});
export const addressSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters"),
  lastName: z.string().trim().min(2, "Last name must be at least 2 characters"),
  country: z.string().trim().min(2, "Country must be at least 2 characters"),
  region: z.string().trim().min(2, "Region must be at least 2 characters"),
  city: z.string().trim().min(2, "City must be at least 2 characters"),
  phone: z
    .string()
    .trim()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^\+?[0-9\s-]+$/, "Please enter a valid phone number"),
});
