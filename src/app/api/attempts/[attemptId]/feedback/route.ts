import { z } from 'zod';
import { requireRequestUser } from '@/lib/auth/request-user';
import { apiError, assertSameOrigin, noStoreJson } from '@/lib/http/api';
import { readBoundedText } from '@/lib/http/read-body';
import { storePreviewFeedback } from '@/lib/attempts/preview-feedback';
import { previewFeedbackSchema } from '@/lib/attempts/preview-feedback-core';

export async function POST(request: Request, { params }: { params: Promise<{ attemptId: string }> }) {
  try {
    assertSameOrigin(request);
    const user = await requireRequestUser(request, ['STUDENT']);
    const id = z.uuid().parse((await params).attemptId);
    if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
      return noStoreJson({ error: 'JSON_REQUIRED' }, 415);
    }
    const raw = await readBoundedText(request, 6000);
    let body: unknown;
    try { body = JSON.parse(raw); } catch { return noStoreJson({ error: 'INVALID_JSON' }, 400); }
    const input = previewFeedbackSchema.parse(body);
    const result = await storePreviewFeedback(user.id, id, input);
    if (result === 'missing') return noStoreJson({ error: 'ATTEMPT_NOT_FOUND' }, 404);
    if (result === 'limited') return noStoreJson({ error: 'FEEDBACK_RATE_LIMITED' }, 429);
    if (result === 'invalid') return noStoreJson({ error: 'INVALID_QUESTION_REFERENCE' }, 400);
    return noStoreJson({ stored: true }, 201);
  } catch (error) {
    return apiError(error, 'FEEDBACK_STORAGE_FAILED');
  }
}
