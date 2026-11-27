import assert from 'node:assert/strict';
import test from 'node:test';
import { previewFeedbackSchema } from '../../src/lib/attempts/preview-feedback-core';
import { createOriginalReadingSample, sampleItems, scoreOriginalReadingSample } from '../../src/lib/content/original-reading-sample';

test('the first-party Reading sample scores only the five published practice questions', () => {
  const sample = createOriginalReadingSample();
  assert.deepEqual(sample.sections.map((section) => section.skill), ['READING']);
  assert.equal(sample.sections[0].timeLimitSeconds, 600);
  assert.equal(sampleItems.length, 5);
  assert.equal(scoreOriginalReadingSample({ 1: ' true ', 2: 'TRUE' }).correct, 1);
  assert.equal(scoreOriginalReadingSample(Object.fromEntries(sampleItems.map((item) => [item.number, item.answer]))).correct, 5);
});

test('preview feedback accepts an explicit contact and a bounded reference', () => {
  assert.deepEqual(previewFeedbackSchema.parse({
    category: 'ACCURACY',
    description: '  The prompt has a typo.  ',
    contact: 'example@example.test',
    section: 'READING',
    question: 12,
  }), {
    category: 'ACCURACY',
    description: 'The prompt has a typo.',
    contact: 'example@example.test',
    section: 'READING',
    question: 12,
  });
});

test('preview feedback rejects extra response data, blank text and malformed references', () => {
  const valid = { category: 'BUG', description: 'The audio did not start.' };
  for (const invalid of [
    { ...valid, essay: 'A private response' },
    { ...valid, description: '    ' },
    { ...valid, description: 'a'.repeat(1001) },
    { ...valid, contact: 'not-an-email' },
    { ...valid, section: 'SPEAKING' },
    { ...valid, question: 3 },
    { ...valid, section: 'LISTENING', question: 101 },
  ]) {
    assert.equal(previewFeedbackSchema.safeParse(invalid).success, false);
  }
});
