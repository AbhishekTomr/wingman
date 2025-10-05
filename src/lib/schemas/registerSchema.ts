import { z } from "zod";

export const registerSchema = z.object({
  first_name: z.string().min(3, {
    message: "Please enter a valid name",
  }),
  last_name: z.string(),
  email: z.string().email(),
  password: z.string().min(8, {
    message: "Please enter a valid password",
  }),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
