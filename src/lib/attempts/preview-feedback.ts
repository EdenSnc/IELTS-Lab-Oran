import 'server-only';

import type { z } from 'zod';
import prisma from '@/lib/prisma';
import { ACADEMIC_PREVIEW_CODE } from './academic-preview-core';
import type { previewFeedbackSchema } from './preview-feedback-core';

export function storePreviewFeedback(userId: string, id: string, input: z.infer<typeof previewFeedbackSchema>) {
  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT 1::integer AS locked FROM pg_advisory_xact_lock(hashtextextended(${'preview-feedback-' + userId}, 0))`;
    const attempt = await tx.assessmentAttempt.findFirst({
      where: { id, userId: userId, entitlement: { product: { code: ACADEMIC_PREVIEW_CODE } } },
      select: { id: true },
    });
    if (!attempt) return 'missing';
    const since = new Date(Date.now() - 15 * 60_000);
    if (await tx.previewFeedback.count({ where: { reporterId: userId, createdAt: { gte: since } } }) >= 5) return 'limited';
    if (input.section) {
      const match = await tx.attemptQuestion.findFirst({
        where: { attemptId: id, skill: input.section, ...(input.question ? { questionNumber: input.question } : {}) },
        select: { id: true },
      });
      if (!match) return 'invalid';
    }
    await tx.previewFeedback.create({ data: { ...input, attemptId: id, reporterId: userId } });
    return 'stored';
  });
}
