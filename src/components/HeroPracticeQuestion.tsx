'use client';

import { useState } from 'react';

const choices = ['TRUE', 'FALSE', 'NOT GIVEN'] as const;
type Choice = typeof choices[number];

export default function HeroPracticeQuestion({ statement, correctAnswer }: { statement: string; correctAnswer: Choice }) {
  const [answer, setAnswer] = useState<Choice>();
  return (
    <div className="home-practice-question">
      <p className="home-practice-label">Question 2</p>
      <p>{statement}</p>
      <fieldset>
        <legend className="sr-only">Choose an answer</legend>
        {choices.map((choice) => (
          <label key={choice}>
            <input type="radio" name="hero-practice-answer" value={choice} checked={answer === choice} onChange={() => setAnswer(choice)} />
            {choice}
          </label>
        ))}
      </fieldset>
      <p className="home-practice-feedback" role="status" aria-atomic="true">
        {answer === correctAnswer ? 'Correct. Weekend hours stayed the same.' : answer ? 'Check the highlighted sentence and try again.' : ''}
      </p>
      {!answer && (
        <details className="home-practice-answer">
          <summary>Show answer</summary>
          <p>Answer: False. Weekend hours stayed the same.</p>
        </details>
      )}
    </div>
  );
}
