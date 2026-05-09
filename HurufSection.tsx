'use client';

import React, { useState, useEffect, useRef } from 'react';

const arabicLetters = [
  { letter: 'أ', name: 'ألف', example: 'أسد', exampleEn: 'Lion', emoji: '🦁', color: 'text-arabic', bg: 'bg-arabic/10', border: 'border-arabic/30' },
  { letter: 'ب', name: 'باء', example: 'بطة', exampleEn: 'Duck', emoji: '🦆', color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/30' },
  { letter: 'ت', name: 'تاء', example: 'تفاحة', exampleEn: 'Apple', emoji: '🍎', color: 'text-math', bg: 'bg-math/10', border: 'border-math/30' },
  { letter: 'ث', name: 'ثاء', example: 'ثعلب', exampleEn: 'Fox', emoji: '🦊', color: 'text-science', bg: 'bg-science/10', border: 'border-science/30' },
  { letter: 'ج', name: 'جيم', example: 'جمل', exampleEn: 'Camel', emoji: '🐪', color: 'text-english', bg: 'bg-english/10', border: 'border-english/30' },
  { letter: 'ح', name: 'حاء', example: 'حصان', exampleEn: 'Horse', emoji: '🐴', color: 'text-creative', bg: 'bg-creative/10', border: 'border-creative/30' },
  { letter: 'خ', name: 'خاء', example: 'خروف', exampleEn: 'Sheep', emoji: '🐑', color: 'text-arabic', bg: 'bg-arabic/10', border: 'border-arabic/30' },
  { letter: 'د', name: 'دال', example: 'دجاجة', exampleEn: 'Chicken', emoji: '🐔', color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/30' },
  { letter: 'ذ', name: 'ذال', example: 'ذئب', exampleEn: 'Wolf', emoji: '🐺', color: 'text-math', bg: 'bg-math/10', border: 'border-math/30' },
  { letter: 'ر', name: 'راء', example: 'ربيع', exampleEn: 'Spring', emoji: '🌸', color: 'text-science', bg: 'bg-science/10', border: 'border-science/30' },
  { letter: 'ز', name: 'زاي', example: 'زهرة', exampleEn: 'Flower', emoji: '🌺', color: 'text-english', bg: 'bg-english/10', border: 'border-english/30' },
  { letter: 'س', name: 'سين', example: 'سمكة', exampleEn: 'Fish', emoji: '🐟', color: 'text-creative', bg: 'bg-creative/10', border: 'border-creative/30' },
];

export default function HurufSection() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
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

  const handleCardClick = (index: number) => {
    setActiveCard(activeCard === index ? null : index);
  };

  return (
    <section id="huruf" ref={sectionRef} className="relative py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-10 reveal-up">
          <div className="inline-flex items-center gap-2 bg-arabic/10 border border-arabic/30 rounded-full px-4 py-2 mb-4">
            <span className="text-arabic">🌙</span>
            <span className="text-arabic text-xs font-bold uppercase tracking-widest">الحروف الأبجدية</span>
          </div>
          <h2 className="text-section-lg font-extrabold text-gradient-arabic mb-3">
            الحروف الأبجدية
          </h2>
          <p className="text-muted-foreground text-base">
            Arabic Alphabet — tap each card to see an example! انقر على كل حرف 👆
          </p>
        </div>

        {/* Letter grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {arabicLetters.map((item, index) => (
            <button
              key={item.letter}
              onClick={() => handleCardClick(index)}
              className={`reveal-scale stagger-${Math.min((index % 5) + 1, 5)} letter-card glass-card rounded-2xl border ${item.border} p-4 sm:p-5 text-center transition-all duration-300 cursor-pointer ${
                activeCard === index ? `${item.bg} scale-105 shadow-lg` : 'hover:scale-105'
              }`}
            >
              {/* Big letter */}
              <div className={`text-4xl sm:text-5xl font-extrabold ${item.color} mb-2 leading-none`} dir="rtl">
                {item.letter}
              </div>

              {/* Letter name */}
              <div className="text-xs font-bold text-muted-foreground mb-2" dir="rtl">
                {item.name}
              </div>

              {/* Example (shown when active) */}
              {activeCard === index && (
                <div className="mt-2 animate-[bounceIn_0.4s_ease-out]">
                  <div className="text-2xl mb-1">{item.emoji}</div>
                  <div className={`text-sm font-extrabold ${item.color}`} dir="rtl">{item.example}</div>
                  <div className="text-xs text-muted-foreground">{item.exampleEn}</div>
                </div>
              )}

              {/* Tap hint */}
              {activeCard !== index && (
                <div className={`text-xs ${item.color} opacity-60 font-medium`}>
                  {item.emoji}
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Encouragement */}
        <div className="text-center mt-8 reveal-up">
          <p className="text-muted-foreground text-sm">
            Tap any letter to see its example! · انقر على أي حرف لرؤية مثال ✨
          </p>
        </div>
      </div>
    </section>
  );
}