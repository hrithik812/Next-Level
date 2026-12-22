import { z } from "zod";

export const createEventValidationSchema = z.object({
  title: z.string({
    required_error: "Title is required",
  }),
  description: z.string({
    required_error: "Description is required",
  }),
  category: z.string({
    required_error: "Category is required",
  }),

  date: z.string({
    required_error: "Date is required",
  }).datetime({
    message: "Invalid date format",
  }),

  location: z.string({
    required_error: "Location is required",
  }),

  total_seats: z.number({
    required_error: "Total seats are required",
  }).int().positive("Total seats must be a positive integer"),

  price: z.number({
    required_error: "Price is required",
  }).nonnegative("Price cannot be negative"),
});