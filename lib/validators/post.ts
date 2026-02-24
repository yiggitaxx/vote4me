import { z } from 'zod';

export const createPostSchema = z.object({
  optionType: z.enum(['IMAGE', 'TEXT']),
  caption: z.string().max(300).optional(),
  optionALabel: z.string().min(1).max(50).default('A'),
  optionBLabel: z.string().min(1).max(50).default('B'),
  optionAText: z.string().max(200).optional(),
  optionBText: z.string().max(200).optional(),
  optionAImageUrl: z.string().url().optional(),
  optionBImageUrl: z.string().url().optional(),
  optionAAlt: z.string().max(120).optional(),
  optionBAlt: z.string().max(120).optional(),
  bgColor: z.string().max(20).optional(),
  textColor: z.string().max(20).optional()
}).superRefine((data, ctx) => {
  if (data.optionType === 'IMAGE' && (!data.optionAImageUrl || !data.optionBImageUrl)) {
    ctx.addIssue({ code: 'custom', message: 'Two images are required for image posts.' });
  }
  if (data.optionType === 'TEXT' && (!data.optionAText || !data.optionBText)) {
    ctx.addIssue({ code: 'custom', message: 'Two text options are required for text mode.' });
  }
});

export const voteSchema = z.object({ choice: z.enum(['A', 'B']) });
export const reportSchema = z.object({
  reason: z.enum(['SPAM', 'NUDITY', 'HATE', 'VIOLENCE', 'OTHER']),
  note: z.string().max(200).optional()
});
