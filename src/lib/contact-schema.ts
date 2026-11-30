import { z } from "zod";

/** Validates the contact form in the browser before anything is sent to EmailJS. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Name is too long."),
  email: z.email("Please enter a valid email address.").trim().max(254, "Email is too long."),
  subject: z.string().trim().min(3, "Please add a short subject.").max(120, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(20, "A few more details would help (20+ characters).")
    .max(4000, "Please keep it under 4,000 characters."),
  /** Honeypot — must stay empty. Hidden from people, tempting for bots. */
  website: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
