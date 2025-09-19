import { z } from 'zod';

export const ExtractedResumeSchema = z.object({
  filename: z.string(),
  name: z.string().nullable(),
  email: z.string().email().nullable(),
  phone: z.string().nullable(),
  skills: z.array(z.string()).default([]),
  meta: z.object({
    allEmails: z.array(z.string()),
    allPhones: z.array(z.string()),
    textLength: z.number().int().nonnegative(),
    pages: z.number().int().positive(),
  }),
});

export type ExtractedResumeDTO = z.infer<typeof ExtractedResumeSchema>;
