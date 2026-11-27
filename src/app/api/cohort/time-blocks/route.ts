import { apiError, noStoreJson } from '@/lib/http/api';
import prisma from '@/lib/prisma';

export async function GET(request?: Request) {
  if (process.env.NODE_ENV === 'development' && process.env.IELTSLAB_LOCAL_PREVIEW === '1'
    && request && ['127.0.0.1', 'localhost'].includes(new URL(request.url).hostname)) {
    return noStoreJson({ blocks: [] });
  }
  try {
    const blocks = await prisma.cohortTimeBlock.findMany({
      where: { published: true },
      orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
      select: { id: true, days: true, startMinutes: true, endMinutes: true },
    });
    return noStoreJson({ blocks });
  } catch (error) {
    return apiError(error, 'COHORT_TIMETABLE_LOAD_FAILED');
  }
}
