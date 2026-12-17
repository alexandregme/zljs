import { z } from "zod";

export const BIO_MAX_LENGTH = 160;

export const profileSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  // The same limit as the `maxLength` of its field, so passing it is an error.
  bio: z
    .string()
    .max(BIO_MAX_LENGTH, `Write at most ${BIO_MAX_LENGTH} characters`),
});
