import type { DeliveryTest } from './delivery-types';

// Original, fictional practice content. Public answer keys are intentional:
// this is a free learning activity, never a paid or certified assessment.
const paragraphs = [
  'In September, Eastbridge University Library began a six-week trial of extended opening hours. During the trial, the building stayed open until 10 p.m. on weekdays instead of closing at 8 p.m. Weekend opening hours did not change. The trial aimed to investigate demand for evening access, not to measure changes in students\' academic results.',
  'An entrance counter recorded visits after 8 p.m. A student who entered twice during an evening could therefore contribute two visits to the total. The counter did not record which activities visitors completed. Existing staff covered the additional hours by adjusting their schedules; the library did not recruit extra staff for the trial.',
  'An optional online survey received 217 responses. Most respondents appreciated the longer hours, although some commented that the building felt cold late in the evening. The survey did not include every library user. At the end of the trial, a committee reviewed the visit counts and survey responses. It had not yet decided whether to keep the extended hours permanently.',
];

type Choice = 'TRUE' | 'FALSE' | 'NOT GIVEN';
const choices: Choice[] = ['TRUE', 'FALSE', 'NOT GIVEN'];
const choiceDescriptions: Record<Choice, string> = {
  TRUE: 'Agrees with the passage',
  FALSE: 'Contradicts the passage',
  'NOT GIVEN': 'The passage does not establish this',
};
export const ORIGINAL_READING_SAMPLE_ID = 'ieltslab-original-reading-sample-v1';

export const sampleItems: ReadonlyArray<{
  number: number; statement: string; answer: Choice; evidence: string | null; explanation: string;
}> = [
  { number: 1, statement: 'Before the trial, the library closed at 8 p.m. on weekdays.', answer: 'TRUE',
    evidence: 'instead of closing at 8 p.m.',
    explanation: 'The passage explicitly contrasts the new 10 p.m. closing time with the previous 8 p.m. time.' },
  { number: 2, statement: 'The trial extended the library\'s weekend opening hours.', answer: 'FALSE',
    evidence: 'Weekend opening hours did not change.',
    explanation: 'The passage directly contradicts the statement: weekend hours remained unchanged.' },
  { number: 3, statement: 'Students who visited after 8 p.m. achieved higher examination marks.', answer: 'NOT GIVEN',
    evidence: null,
    explanation: 'No examination-mark comparison is reported. The trial did not aim to measure academic results, but that does not establish whether visitors had higher or lower marks.' },
  { number: 4, statement: 'Participation in the online survey was voluntary.', answer: 'TRUE',
    evidence: 'An optional online survey received 217 responses.',
    explanation: 'Optional means voluntary. The statement paraphrases information explicitly provided in the passage.' },
  { number: 5, statement: 'By the end of the trial, the committee had decided to retain the longer hours permanently.', answer: 'FALSE',
    evidence: 'It had not yet decided whether to keep the extended hours permanently.',
    explanation: 'The passage states that no decision had yet been made. Reviewing evidence is not the same as deciding to retain the hours.' },
];

export function createOriginalReadingSample(): DeliveryTest {
  return {
    id: ORIGINAL_READING_SAMPLE_ID, title: 'Free Reading practice: library opening hours', variant: 'ACADEMIC', version: 1,
    sections: [{
      id: 'public-reading', skill: 'READING', displayOrder: 1, timeLimitSeconds: 600,
      parts: [{
        id: 'public-reading-part', slot: 'READING_SECTION_1', title: 'A trial of longer library hours',
        instructionsHtml: '<p>Original fictional practice material. Answer questions 1–5. This short activity does not estimate an IELTS band.</p>',
        recommendedTimeSeconds: 600,
        stimuli: [{
          id: 'public-reading-passage', type: 'READING_PASSAGE', displayOrder: 1,
          title: 'A trial of longer library hours', bodyHtml: paragraphs.map((text) => `<p>${text}</p>`).join(''),
          plainText: paragraphs.join('\n\n'), assetUrl: null,
        }],
        questionGroups: sampleItems.map((item) => ({
          id: `public-reading-tfng-${item.number}`, displayOrder: item.number, questionType: 'TRUE_FALSE_NOT_GIVEN',
          responseKind: 'SINGLE_CHOICE', scoringStrategy: 'PER_QUESTION',
          sourceNumberStart: item.number, sourceNumberEnd: item.number,
          instructionsHtml: item.number === 1 ? '<p>Choose TRUE if the statement agrees with the passage, FALSE if it contradicts the passage, or NOT GIVEN if the passage does not establish whether it is true or false.</p>' : null,
          promptHtml: `<p>${item.statement}</p>`, options: choices.map((label) => ({ label, text: choiceDescriptions[label] })), maxMarks: 1,
          minWordCount: null, maxWords: null, allowNumbers: null, rawAnswerInstruction: null,
          questions: [{
            id: `public-reading-q${item.number}`, stableKey: `public-reading-v1-q${item.number}`,
            sourceNumber: item.number, displayOrder: item.number, promptHtml: `<p>${item.statement}</p>`, maxMarks: 1,
          }],
        })),
      }],
    }],
  };
}

export function scoreOriginalReadingSample(answers: Record<number, string>) {
  const items = sampleItems.map((item) => {
    const raw = answers[item.number]?.trim().toUpperCase();
    const selected = choices.find((choice) => choice === raw) ?? null;
    return { ...item, selected, correct: selected === item.answer };
  });
  return { correct: items.filter((item) => item.correct).length, total: items.length, items };
}
