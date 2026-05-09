'use client';

import React, { useEffect, useRef } from 'react';

const grades = [
  {
    grade: 'KG',
    ageRange: 'Ages 4–5',
    ageAr: 'رياض الأطفال',
    emoji: '🌱',
    subjects: ['Basic Shapes', 'Colors', 'Numbers 1–5', 'الحروف الأبجدية'],
    color: 'text-arabic',
    bg: 'bg-arabic/10',
    border: 'border-arabic/30',
    glow: 'glow-arabic',
  },
  {
    grade: 'Grade 1',
    ageRange: 'Ages 6–7',
    ageAr: 'الصف الأول',
    emoji: '🌟',
    subjects: ['ABC Alphabet', 'Numbers 1–10', 'Simple Words', 'الكلمات البسيطة'],
    color: 'text-english',
    bg: 'bg-english/10',
    border: 'border-english/30',
    glow: 'glow-english',
  },
  {
    grade: 'Grade 2',
    ageRange: 'Ages 7–8',
    ageAr: 'الصف الثاني',
    emoji: '🚀',
    subjects: ['Addition & Subtraction', 'Short Stories', 'Animals & Plants', 'الجمع والطرح'],
    color: 'text-math',
    bg: 'bg-math/10',
    border: 'border-math/30',
    glow: 'glow-math',
  },
  {
    grade: 'Grade 3',
    ageRange: 'Ages 8–9',
    ageAr: 'الصف الثالث',
    emoji: '⭐',
    subjects: ['Sentences', 'Human Body', 'Multiplication Intro', 'القصص الطويلة'],
    color: 'text-science',
    bg: 'bg-science/10',
    border: 'border-science/30',
    glow: 'glow-science',
  },
];

export default function AgeGuideSection() {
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
      { threshold: 0.1 }
    );
    const elements = sectionRef?.current?.querySelectorAll('.reveal-up, .reveal-scale');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 sm:py-20 px-4 sm:px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-80 h-80 blob-primary opacity-15" />
        <div className="absolute top-0 right-1/3 w-64 h-64 blob-arabic opacity-10" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 reveal-up">
          <div className="inline-flex items-center gap-2 bg-secondary/60 border border-border/30 rounded-full px-4 py-2 mb-6">
            <span className="text-sm">🎓</span>
            <span className="text-muted-foreground text-xs sm:text-sm font-semibold uppercase tracking-widest">
              Learning Path
            </span>
          </div>
          <h2 className="text-section-lg font-extrabold text-foreground mb-4">
            <span className="text-gradient-purple">Your Journey</span> Through the Galaxy
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Content designed for each age group — from first stars to full space explorer!
          </p>
        </div>

        {/* Age cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {grades?.map((grade, index) => (
            <div
              key={grade?.grade}
              className={`reveal-scale stagger-${index + 1} glass-card rounded-3xl border ${grade?.border} p-6 hover:${grade?.glow} interactive-card`}
            >
              {/* Grade badge */}
              <div className={`inline-flex items-center gap-2 ${grade?.bg} border ${grade?.border} rounded-full px-3 py-1 mb-4`}>
                <span className={`text-xs font-extrabold ${grade?.color}`}>{grade?.grade}</span>
              </div>

              {/* Emoji */}
              <div className="text-4xl mb-3 float-slow inline-block" style={{ animationDelay: `${index * 0.3}s` }}>
                {grade?.emoji}
              </div>

              {/* Age range */}
              <h3 className={`text-lg font-extrabold ${grade?.color} mb-1`}>{grade?.ageRange}</h3>
              <p className="text-muted-foreground text-sm mb-4 font-medium">{grade?.ageAr}</p>

              {/* Topics */}
              <ul className="space-y-2">
                {grade?.subjects?.map((subject) => (
                  <li key={subject} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className={`w-1.5 h-1.5 rounded-full ${grade?.bg} border ${grade?.border} flex-shrink-0`}
                      style={{ background: `var(--${grade?.grade === 'KG' ? 'arabic' : grade?.grade === 'Grade 1' ? 'english' : grade?.grade === 'Grade 2' ? 'math' : 'science'})` }}
                    />
                    {subject}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Progress path (visual connector) */}
        <div className="hidden lg:flex items-center justify-center mt-8 gap-0">
          {grades?.map((grade, index) => (
            <React.Fragment key={grade?.grade}>
              <div className={`w-8 h-8 rounded-full ${grade?.bg} border ${grade?.border} flex items-center justify-center text-sm`}>
                {grade?.emoji}
              </div>
              {index < grades?.length - 1 && (
                <div className="flex-1 h-px bg-gradient-to-r from-border/50 to-border/50 mx-2" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}