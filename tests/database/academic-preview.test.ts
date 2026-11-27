import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';

const databaseUrl = process.env.TEST_DATABASE_URL;

test('local Academic preview admits one attempt, preserves Writing and stores private feedback', {
  skip: databaseUrl ? false : 'TEST_DATABASE_URL is required for database tests',
}, async () => {
  const target = new URL(databaseUrl!);
  assert.equal(target.hostname, '127.0.0.1');
  assert.equal(target.pathname, '/ieltslab_preview_test');
  process.env.DATABASE_URL = databaseUrl;
  process.env.NEXT_PUBLIC_SUPABASE_URL = 'http://127.0.0.1:3473';
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'publishable-local-preview-placeholder';
  process.env.ENCRYPTION_KEY = '11'.repeat(32);
  const [
    { default: prisma },
    { encrypt },
    { completeAccountOnboarding },
    { ACADEMIC_PREVIEW_CODE, ACADEMIC_PREVIEW_BLUEPRINT_CODE },
    { openAcademicPreview },
    { submitAndGradeObjectiveAttempt },
    { loadStoredAttemptResult },
    { storePreviewFeedback },
  ] = await Promise.all([
    import('../../src/lib/prisma'),
    import('../../src/lib/crypto'),
    import('../../src/lib/auth/account-readiness'),
    import('../../src/lib/attempts/academic-preview-core'),
    import('../../src/lib/attempts/academic-preview'),
    import('../../src/lib/attempts/objective-attempt-grading'),
    import('../../src/lib/attempts/attempt-results'),
    import('../../src/lib/attempts/preview-feedback'),
  ]);

  const suffix = randomUUID();
  const user = await prisma.user.create({ data: { id: randomUUID(), email: `local-${suffix}@example.invalid` } });
  await completeAccountOnboarding({
    userId: user.id, name: 'Local Fixture', whatsapp: `+213${Math.floor(100_000_000 + Math.random() * 900_000_000)}`,
    wilaya: '31 Oran', preferredLocale: 'en', termsAccepted: true, privacyAccepted: true, marketingAccepted: false,
  });
  const source = await prisma.contentSource.create({ data: { provider: 'OTHER', name: `Local preview test ${suffix}` } });
  const content = await prisma.test.create({
    data: { sourceId: source.id, externalId: suffix, title: 'Synthetic verification only', variant: 'ACADEMIC', sourceYear: 2026 },
  });
  const version = await prisma.testVersion.create({
    data: { testId: content.id, version: 1, status: 'DRAFT', contentHash: `fixture-${suffix}` },
  });
  const reading = await prisma.testSection.create({
    data: { testVersionId: version.id, skill: 'READING', displayOrder: 1, timeLimitSeconds: 600 },
  });
  const writing = await prisma.testSection.create({
    data: { testVersionId: version.id, skill: 'WRITING', displayOrder: 2, timeLimitSeconds: 600 },
  });
  const parts = [
    { section: reading.id, slot: 'READING_SECTION_1', type: 'SHORT_ANSWER', objective: true },
    { section: writing.id, slot: 'WRITING_TASK_1', type: 'WRITING_TASK_1_ACADEMIC', objective: false },
    { section: writing.id, slot: 'WRITING_TASK_2', type: 'WRITING_TASK_2_ESSAY', objective: false },
  ] as const;
  for (const { section, slot, type, objective } of parts) {
    const part = await prisma.testPart.create({
      data: { testSectionId: section, sourceKey: slot, slot, reviewStatus: 'VERIFIED' },
    });
    await prisma.stimulus.create({
      data: {
        testPartId: part.id, sourceKey: slot, type: objective ? 'READING_PASSAGE' : 'WRITING_PROMPT',
        displayOrder: 1, plainText: 'Synthetic verification material.', reviewStatus: 'VERIFIED',
      },
    });
    const group = await prisma.questionGroup.create({
      data: {
        testPartId: part.id, sourceKey: slot, displayOrder: 1, questionType: type,
        responseKind: objective ? 'SHORT_TEXT' : 'LONG_TEXT', scoringStrategy: objective ? 'PER_ITEM_EXACT' : 'RUBRIC',
        maxMarks: Number(objective), independent: true, reviewStatus: 'VERIFIED',
        questions: { create: { stableKey: 'q1', sourceNumber: 1, displayOrder: 1, maxMarks: Number(objective) } },
      },
    });
    if (objective) {
      await prisma.answerKey.create({
        data: {
          questionGroupId: group.id, formatVersion: 1, sourceType: 'HUMAN_VERIFIED', reviewStatus: 'VERIFIED',
          verifiedById: user.id, verifiedAt: new Date(), normalization: { caseSensitive: false },
          encryptedPayload: encrypt(JSON.stringify({ strategy: 'PER_ITEM_EXACT', answersByStableKey: { q1: ['correct'] } })),
        },
      });
    }
  }

  await prisma.testVersion.update({ where: { id: version.id }, data: { status: 'PUBLISHED', publishedAt: new Date() } });
  const code = ACADEMIC_PREVIEW_BLUEPRINT_CODE;
  const existing = await prisma.testBlueprint.findUnique({ where: { code_version: { code, version: 1 } } });
  assert.equal(existing, null, 'Start with a fresh isolated fixture database');
  const blueprint = await prisma.testBlueprint.create({
    data: {
      code, version: 1, name: 'Synthetic verification blueprint', variant: 'ACADEMIC',
      fixedTestVersionId: version.id, status: 'PUBLISHED', publishedAt: new Date(),
      slots: { create: parts.map((part, index) => ({
        partSlot: part.slot, displayOrder: index + 1, requiredCount: 1, selectionMode: 'WHOLE_PART', targetMarks: Number(part.objective),
      })) },
    },
  });
  const repeated = await Promise.all([openAcademicPreview(user.id), openAcademicPreview(user.id), openAcademicPreview(user.id)]);
  assert.equal(new Set(repeated.map(({ id }) => id)).size, 1);
  const attemptId = repeated[0].id;
  const attempt = await prisma.assessmentAttempt.findUniqueOrThrow({
    where: { id: attemptId },
    include: { entitlement: { include: { product: { include: { blueprints: true } } } }, questions: { include: { response: true } } },
  });
  assert.equal(attempt.entitlement?.attemptsUsed, 1);
  assert.equal(attempt.entitlement?.product.priceMinor, 0);
  assert.equal(attempt.entitlement?.product.active, false);
  assert.deepEqual(attempt.entitlement?.product.blueprints.map(({ blueprintId }) => blueprintId), [blueprint.id]);
  assert.equal(attempt.questions.length, 3);

  await prisma.assessmentAttempt.update({ where: { id: attemptId }, data: { state: 'ACTIVE', startedAt: new Date() } });
  const essay = 'Synthetic fixture essay.';
  for (const question of attempt.questions) {
    assert.ok(question.response);
    await prisma.response.update({
      where: { id: question.response.id },
      data: { answer: question.skill === 'WRITING' ? essay : 'correct' },
    });
  }
  const results = await Promise.all([submitAndGradeObjectiveAttempt(attemptId, user.id), submitAndGradeObjectiveAttempt(attemptId, user.id)]);
  assert.ok(results.every(({ writingGradingRunId }) => writingGradingRunId === null));
  assert.equal(await prisma.gradingRun.count({ where: { attemptId } }), 0);
  const stored = await loadStoredAttemptResult(attemptId, user.id);
  assert.equal(stored.writingStatus, 'UNAVAILABLE');
  assert.equal(stored.scores.find(({ skill }) => skill === 'READING')?.rawScore, 1);
  assert.equal(stored.overallBand, null);
  const written = await prisma.attemptQuestion.findMany({ where: { attemptId, skill: 'WRITING' }, include: { response: true } });
  assert.ok(written.every(({ response }) => response?.answer === essay && response.finalizedAt));
  const report = { category: 'BUG', description: 'The prompt view had an issue.', section: 'WRITING', question: 1 } as const;
  assert.equal(await storePreviewFeedback(randomUUID(), attemptId, report), 'missing');
  assert.equal(await storePreviewFeedback(user.id, attemptId, { ...report, question: 99 }), 'invalid');
  const outcomes = await Promise.all(Array.from({ length: 7 }, () => storePreviewFeedback(user.id, attemptId, report)));
  assert.equal(outcomes.filter((value) => value === 'stored').length, 5);
  assert.equal(outcomes.filter((value) => value === 'limited').length, 2);
  const reports = await prisma.previewFeedback.findMany({ where: { attemptId } });
  assert.ok(reports.every(({ description, contact }) => description === report.description && contact === null));
  assert.equal(await prisma.product.count({ where: { code: ACADEMIC_PREVIEW_CODE } }), 1);
  await prisma.$disconnect();
});
