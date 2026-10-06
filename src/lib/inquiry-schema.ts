import { z } from "zod";
import {
  cateringOptions,
  courtyardOptions,
  durationOptions,
  occasionOptions,
  technologyOptions,
} from "@/content/inquiry";

export const inquirySchema = z.object({
  occasion: z.enum(occasionOptions),
  date: z.string().trim().max(40).optional().default(""),
  duration: z.enum(durationOptions),
  guests: z.coerce.number().int().min(1),
  technology: z.array(z.enum(technologyOptions)).max(technologyOptions.length).default([]),
  catering: z.enum(cateringOptions),
  courtyard: z.enum(courtyardOptions),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(180),
  message: z.string().trim().min(10).max(2000),
  consent: z.literal(true),
  website: z.string().max(0).optional().default(""),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
