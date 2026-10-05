import { z } from "zod";

export const inquirySchema = z.object({
  occasion: z.string().trim().min(2).max(80),
  date: z.string().trim().max(40).optional().default(""),
  guests: z.coerce.number().int().min(1),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(180),
  message: z.string().trim().min(10).max(2000),
  consent: z.literal(true),
  website: z.string().max(0).optional().default(""),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
