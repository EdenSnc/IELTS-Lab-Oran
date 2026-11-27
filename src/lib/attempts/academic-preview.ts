import 'server-only';

import { AttemptMode } from '@prisma/client';
import prisma from '@/lib/prisma';
import { assertAccountReady } from '@/lib/auth/account-readiness';
import { AuthError } from '@/lib/auth/request-user';
import { getFullMockSimulatorSource } from '@/lib/content/load-delivery-test';
import { createAuthenticatedAttempt } from './attempt-service';
import { ACADEMIC_PREVIEW_BLUEPRINT_CODE, ACADEMIC_PREVIEW_CODE } from './academic-preview-core';

export async function getAcademicPreviewBlueprint() {
  const source = await getFullMockSimulatorSource();
  if (!source) return null;
  return prisma.testBlueprint.findFirst({
    where: {
      code: ACADEMIC_PREVIEW_BLUEPRINT_CODE,
      version: 1,
      variant: 'ACADEMIC',
      status: 'PUBLISHED',
      fixedTestVersionId: source.id,
      fixedTestVersion: { status: 'PUBLISHED', test: { variant: 'ACADEMIC' } },
    },
    select: { id: true },
  });
}

export async function openAcademicPreview(userId: string) {
  if (process.env.ATTEMPTS_ENABLED === 'false') throw new AuthError('PREVIEW_UNAVAILABLE', 503);
  await assertAccountReady(userId);
  const blueprint = await getAcademicPreviewBlueprint();
  if (!blueprint) throw new AuthError('PREVIEW_UNAVAILABLE', 503);

  // A transaction-level lock makes first-time provisioning single-writer for
  // this account. The existing attempt reservation enforces the one-attempt cap.
  const entitlement = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT 1::integer AS locked FROM pg_advisory_xact_lock(hashtextextended(${ACADEMIC_PREVIEW_CODE + userId}, 0))`;
    const product = await tx.product.upsert({
      where: { code: ACADEMIC_PREVIEW_CODE },
      create: {
        code: ACADEMIC_PREVIEW_CODE,
        name: 'Free Academic mock preview',
        tier: 'TIER_2_DIAGNOSTIC',
        active: false,
        priceMinor: 0,
        currency: 'DZD',
        maximumAttempts: 1,
        blueprints: { create: { blueprintId: blueprint.id } },
      },
      update: {},
      select: { id: true },
    });
    const existing = await tx.entitlement.findFirst({
      where: { productId: product.id, userId, orderId: null, accessCodeId: null },
      select: { id: true },
    });
    return existing ?? tx.entitlement.create({
      data: { userId, productId: product.id, status: 'ACTIVE', maximumAttempts: 1 },
      select: { id: true },
    });
  });

  const findAttempt = () => prisma.assessmentAttempt.findFirst({
    where: { userId, entitlementId: entitlement.id, blueprintId: blueprint.id, state: { notIn: ['ABANDONED', 'EXPIRED'] } },
    orderBy: { createdAt: 'desc' },
    select: { id: true, state: true },
  });
  const existing = await findAttempt();
  if (existing && existing.state !== 'DRAFT') return existing;
  try {
    return await createAuthenticatedAttempt({ userId, entitlementId: entitlement.id, blueprintId: blueprint.id, mode: AttemptMode.STRICT });
  } catch (error) {
    const concurrent = await findAttempt();
    if (concurrent && concurrent.state !== 'DRAFT') return concurrent;
    throw error;
  }
}
