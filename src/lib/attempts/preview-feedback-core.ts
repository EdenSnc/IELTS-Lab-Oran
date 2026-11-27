import { z } from 'zod';

export const feedbackCategories = ['BUG', 'ACCURACY', 'GENERAL'] as const;
export const feedbackSections = ['LISTENING', 'READING', 'WRITING'] as const;

export const previewFeedbackSchema = z.object({
  category: z.enum(feedbackCategories),
  description: z.string().trim().min(5).max(1000),
  contact: z.email().max(254).optional(),
  section: z.enum(feedbackSections).optional(),
  question: z.number().int().min(1).max(100).optional(),
}).strict().refine((input) => !input.question || input.section !== undefined);
