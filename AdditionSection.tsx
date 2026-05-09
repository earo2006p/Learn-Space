'use client';

import React, { useState, useEffect, useRef } from 'react';

interface Problem {
  a: number;
  b: number;
  emoji: string;
  label: string;
}

const additionProblems: Problem[] = [
  { a: 1, b: 2, emoji: '🚀', label: 'Rockets' },
  { a: 2, b: 3, emoji: '⭐', label: 'Stars' },
  { a: 3, b: 4, emoji: '🌙', label: 'Moons' },
  { a: 4, b: 2, emoji: '🪐', label: 'Planets' },
  { a: 5, b: 3, emoji: '🛸', label: 'UFOs' },
  { a: 2, b: 6, emoji: '🌟', label: 'Glowing Stars' },
];

export default function AdditionSection() {
  const [answers, setAnswers] = useState<{ [key: number]: boolean | null }>({});
  const [inputs, setInputs] = useState<{ [key: number]: string }>({});
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.05 }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal-up, .reveal-scale');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const checkAnswer = (index: number, problem: Problem) => {
    const userAnswer = parseInt(inputs[index] || '');
    const correct = problem.a + problem.b;
    setAnswers((prev) => ({ ...prev, [index]: userAnswer === correct }));
  };

  const resetProblem = (index: number) => {
    setAnswers((prev) => ({ ...prev, [index]: null }));
    setInputs((prev) => ({ ...prev, [index]: '' }));
  };

  return (
    <section id="addition" ref={sectionRef} className="relative py-12 sm:py-16 px-4 sm:px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 blob-math opacity-15" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10 reveal-up">
          <div className="inline-flex items-center gap-2 bg-math/10 border border-math/30 rounded-full px-4 py-2 mb-4">
            <span className="text-math">➕</span>
            <span className="text-math text-xs font-bold uppercase tracking-widest">الجمع · Addition</span>
          </div>
          <h2 className="text-section-lg font-extrabold text-gradient-math mb-3">
            Addition with Space Objects!
          </h2>
          <p className="text-muted-foreground text-base">
            Count the emojis and type the answer! · عد الرموز واكتب الإجابة ✏️
          </p>
        </div>

        {/* Problem cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {additionProblems.map((problem, index) => (
            <div
              key={index}
              className={`reveal-scale stagger-${Math.min((index % 3) + 1, 5)} glass-card rounded-3xl border ${
                answers[index] === true
                  ? 'border-science/50 glow-science'
                  : answers[index] === false
                  ? 'border-arabic/50' :'border-math/30'
              } p-6 transition-all duration-300`}
            >
              {/* Visual representation */}
              <div className="flex items-center justify-center gap-3 mb-6">
                {/* Group A */}
                <div className="flex flex-wrap gap-1 justify-center max-w-[80px]">
                  {Array.from({ length: problem.a }).map((_, i) => (
                    <span key={i} className="text-xl sm:text-2xl">{problem.emoji}</span>
                  ))}
                </div>

                {/* Plus sign */}
                <div className="text-2xl sm:text-3xl font-extrabold text-math">+</div>

                {/* Group B */}
                <div className="flex flex-wrap gap-1 justify-center max-w-[80px]">
                  {Array.from({ length: problem.b }).map((_, i) => (
                    <span key={i} className="text-xl sm:text-2xl">{problem.emoji}</span>
                  ))}
                </div>
              </div>

              {/* Equation */}
              <div className="text-center text-xl sm:text-2xl font-extrabold text-foreground mb-4">
                <span className="text-math">{problem.a}</span>
                <span className="text-foreground mx-2">+</span>
                <span className="text-math">{problem.b}</span>
                <span className="text-foreground mx-2">=</span>
                <span className="text-muted-foreground">?</span>
              </div>

              {/* Label */}
              <p className="text-center text-xs text-muted-foreground mb-4 font-medium">
                {problem.label} · {problem.emoji}
              </p>

              {/* Answer input */}
              {answers[index] === null || answers[index] === undefined ? (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={inputs[index] || ''}
                    onChange={(e) => setInputs((prev) => ({ ...prev, [index]: e.target.value }))}
                    placeholder="?"
                    className="flex-1 bg-secondary/60 border border-math/30 text-foreground text-center text-xl font-extrabold rounded-xl px-3 py-3 focus:outline-none focus:border-math focus:ring-2 focus:ring-math/30"
                  />
                  <button
                    onClick={() => checkAnswer(index, problem)}
                    className="bg-math hover:opacity-90 text-accent-foreground px-4 py-3 rounded-xl font-extrabold text-sm transition-all hover:scale-105"
                  >
                    ✓ Check
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  {answers[index] === true ? (
                    <div className="animate-[bounceIn_0.5s_ease-out]">
                      <div className="text-3xl mb-2">🎉⭐🎉</div>
                      <p className="text-science font-extrabold text-lg">Correct! · صحيح!</p>
                      <p className="text-muted-foreground text-sm">
                        {problem.a} + {problem.b} = {problem.a + problem.b}
                      </p>
                    </div>
                  ) : (
                    <div className="animate-[bounceIn_0.5s_ease-out]">
                      <div className="text-3xl mb-2">💪 Try Again!</div>
                      <p className="text-arabic font-extrabold text-sm">Keep trying! · حاول مرة أخرى!</p>
                    </div>
                  )}
                  <button
                    onClick={() => resetProblem(index)}
                    className="mt-3 text-xs text-muted-foreground hover:text-foreground underline transition-colors"
                  >
                    Try again · حاول مرة أخرى
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}