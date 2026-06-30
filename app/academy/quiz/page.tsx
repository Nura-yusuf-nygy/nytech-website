"use client";

import { useMemo, useState } from 'react';
import { quizQuestions } from '../data/sampleData';

export default function QuizPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    if (!submitted) return 0;
    return quizQuestions.reduce((count, question) => {
      return count + (answers[question.id] === question.answer ? 1 : 0);
    }, 0);
  }, [submitted, answers]);

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="badge">Assessment Quiz</p>
        <h1 className="headline-large max-w-4xl">Test your knowledge with an academy quiz</h1>
        <p className="subhead max-w-3xl">Answer multiple-choice questions and receive a score with pass/fail status.</p>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-6"
      >
        {quizQuestions.map((question) => (
          <div key={question.id} className="card">
            <h2 className="text-lg font-semibold text-slate-100 mb-4">{question.question}</h2>
            <div className="grid gap-3">
              {question.options.map((option) => (
                <label key={option} className="rounded-3xl border border-slate-700/80 bg-slate-950/90 p-4 cursor-pointer transition hover:border-cyan-500/80">
                  <input
                    type="radio"
                    name={question.id}
                    value={option}
                    checked={answers[question.id] === option}
                    onChange={() => setAnswers({ ...answers, [question.id]: option })}
                    className="mr-3 accent-cyan-400"
                  />
                  <span className="text-slate-300">{option}</span>
                </label>
              ))}
            </div>
          </div>
        ))}

        <button type="submit" className="btn-primary">
          Submit quiz
        </button>
      </form>

      {submitted ? (
        <div className="card rounded-3xl border border-slate-700/80 bg-slate-950/90 p-6">
          <h2 className="text-2xl font-semibold text-slate-100 mb-3">Quiz results</h2>
          <p className="text-slate-300 mb-3">You scored {score} of {quizQuestions.length}.</p>
          <p className={`text-sm ${score >= quizQuestions.length * 0.7 ? 'text-emerald-300' : 'text-rose-300'}`}>
            {score >= quizQuestions.length * 0.7 ? 'Pass' : 'Fail'}
          </p>
        </div>
      ) : null}
    </div>
  );
}
