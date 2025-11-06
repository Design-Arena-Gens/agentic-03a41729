"use client";

import { useMemo, useState } from 'react';

type Q = {
  id: string;
  q: string;
  choices: string[];
  answer: number;
  hint?: string;
};

const questions: Q[] = [
  {
    id: 'es6-let-const',
    q: 'Which is best for a variable that never reassigns?',
    choices: ['var', 'let', 'const', 'function'],
    answer: 2,
    hint: 'Default to immutability.'
  },
  {
    id: 'arrow-this',
    q: 'Arrow functions bind their own this value.',
    choices: ['True', 'False'],
    answer: 1,
    hint: 'They capture from the surrounding scope.'
  },
  {
    id: 'ng-repeat',
    q: 'Which AngularJS directive repeats a template for items?',
    choices: ['ng-bind', 'ng-model', 'ng-show', 'ng-repeat'],
    answer: 3
  }
];

export default function QuizPage() {
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    if (!submitted) return 0;
    return questions.reduce((acc, q) => acc + ((answers[q.id] ?? -1) === q.answer ? 1 : 0), 0);
  }, [submitted, answers]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Quick Quiz</h1>
      <p className="text-gray-700">Test your understanding. Instant feedback, no pressure.</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-6"
      >
        {questions.map((q) => {
          const chosen = answers[q.id] ?? null;
          const correct = chosen === q.answer;
          return (
            <div key={q.id} className="card p-4">
              <div className="font-medium mb-3">{q.q}</div>
              <div className="grid grid-cols-2 gap-2">
                {q.choices.map((c, idx) => (
                  <label key={idx} className="flex items-center gap-2 border rounded p-2 cursor-pointer">
                    <input
                      type="radio"
                      name={q.id}
                      checked={chosen === idx}
                      onChange={() => setAnswers((a) => ({ ...a, [q.id]: idx }))}
                    />
                    <span>{c}</span>
                  </label>
                ))}
              </div>
              {submitted && (
                <div className={correct ? 'text-green-700 mt-2' : 'text-red-700 mt-2'}>
                  {correct ? '? Correct!' : `? Incorrect. ${q.hint ? 'Hint: ' + q.hint : ''}`}
                </div>
              )}
            </div>
          );
        })}

        <div className="flex items-center gap-3">
          <button type="submit" className="btn">Submit</button>
          {submitted && (
            <span className="text-sm text-gray-700">Score: {score} / {questions.length}</span>
          )}
        </div>
      </form>
    </div>
  );
}
