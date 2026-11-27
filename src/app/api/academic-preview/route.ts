import { openAcademicPreview } from '@/lib/attempts/academic-preview';
import { requireRequestDeviceSlot } from '@/lib/auth/device-slots';
import { requireRequestUser } from '@/lib/auth/request-user';
import { apiError, assertSameOrigin, noStoreJson } from '@/lib/http/api';

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const user = await requireRequestUser(request, ['STUDENT']);
    await requireRequestDeviceSlot(request, user.id);
    const attempt = await openAcademicPreview(user.id);
    return noStoreJson({ id: attempt.id });
  } catch (error) {
    return apiError(error, 'PREVIEW_START_FAILED');
  }
}
