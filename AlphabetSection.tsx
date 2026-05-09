'use client';

import React, { useState, useEffect, useRef } from 'react';

const alphabet = [
  { letter: 'A', word: 'Astronaut', emoji: '👨‍🚀', arabic: 'رائد فضاء' },
  { letter: 'B', word: 'Balloon', emoji: '🎈', arabic: 'بالون' },
  { letter: 'C', word: 'Cat', emoji: '🐱', arabic: 'قطة' },
  { letter: 'D', word: 'Dog', emoji: '🐶', arabic: 'كلب' },
  { letter: 'E', word: 'Earth', emoji: '🌍', arabic: 'أرض' },
  { letter: 'F', word: 'Fish', emoji: '🐟', arabic: 'سمكة' },
  { letter: 'G', word: 'Galaxy', emoji: '🌌', arabic: 'مجرة' },
  { letter: 'H', word: 'Horse', emoji: '🐴', arabic: 'حصان' },
  { letter: 'I', word: 'Ice cream', emoji: '🍦', arabic: 'آيس كريم' },
  { letter: 'J', word: 'Jellyfish', emoji: '🪼', arabic: 'قنديل البحر' },
  { letter: 'K', word: 'Kite', emoji: '🪁', arabic: 'طائرة ورقية' },
  { letter: 'L', word: 'Lion', emoji: '🦁', arabic: 'أسد' },
  { letter: 'M', word: 'Moon', emoji: '🌙', arabic: 'قمر' },
  { letter: 'N', word: 'Night', emoji: '🌃', arabic: 'ليل' },
  { letter: 'O', word: 'Octopus', emoji: '🐙', arabic: 'أخطبوط' },
  { letter: 'P', word: 'Planet', emoji: '🪐', arabic: 'كوكب' },
  { letter: 'Q', word: 'Queen', emoji: '👑', arabic: 'ملكة' },
  { letter: 'R', word: 'Rocket', emoji: '🚀', arabic: 'صاروخ' },
  { letter: 'S', word: 'Star', emoji: '⭐', arabic: 'نجمة' },
  { letter: 'T', word: 'Tiger', emoji: '🐯', arabic: 'نمر' },
  { letter: 'U', word: 'Universe', emoji: '✨', arabic: 'كون' },
  { letter: 'V', word: 'Volcano', emoji: '🌋', arabic: 'بركان' },
  { letter: 'W', word: 'Whale', emoji: '🐋', arabic: 'حوت' },
  { letter: 'X', word: 'X-ray', emoji: '🩻', arabic: 'أشعة سينية' },
  { letter: 'Y', word: 'Yellow', emoji: '💛', arabic: 'أصفر' },
  { letter: 'Z', word: 'Zebra', emoji: '🦓', arabic: 'حمار وحشي' },
];

const cardColors = [
  { color: 'text-english', bg: 'bg-english/10', border: 'border-english/30' },
  { color: 'text-arabic', bg: 'bg-arabic/10', border: 'border-arabic/30' },
  { color: 'text-math', bg: 'bg-math/10', border: 'border-math/30' },
  { color: 'text-science', bg: 'bg-science/10', border: 'border-science/30' },
  { color: 'text-creative', bg: 'bg-creative/10', border: 'border-creative/30' },
  { color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/30' },
];

export default function AlphabetSection() {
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
    const elements = sectionRef?.current?.querySelectorAll('.reveal-up, .reveal-scale');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="alphabet" ref={sectionRef} className="relative py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 reveal-up">
          <div className="inline-flex items-center gap-2 bg-english/10 border border-english/30 rounded-full px-4 py-2 mb-4">
            <span className="text-english">🔤</span>
            <span className="text-english text-xs font-bold uppercase tracking-widest">A to Z Alphabet</span>
          </div>
          <h2 className="text-section-lg font-extrabold text-gradient-english mb-3">
            The ABC Alphabet
          </h2>
          <p className="text-muted-foreground text-base">
            Tap each letter to discover a space word! · انقر على كل حرف 👆
          </p>
        </div>

        {/* Alphabet grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-2 sm:gap-3">
          {alphabet?.map((item, index) => {
            const scheme = cardColors?.[index % cardColors?.length];
            return (
              <button
                key={item?.letter}
                onClick={() => setActiveCard(activeCard === index ? null : index)}
                className={`reveal-scale stagger-${Math.min((index % 5) + 1, 5)} letter-card glass-card rounded-2xl border ${scheme?.border} p-3 sm:p-4 text-center transition-all duration-300 cursor-pointer ${
                  activeCard === index ? `${scheme?.bg} scale-110 shadow-xl` : ''
                }`}
              >
                {/* Big letter */}
                <div className={`text-3xl sm:text-4xl font-extrabold ${scheme?.color} mb-1 leading-none`}>
                  {item?.letter}
                </div>
                {/* Lowercase */}
                <div className={`text-base sm:text-lg font-bold ${scheme?.color} opacity-60 mb-1`}>
                  {item?.letter?.toLowerCase()}
                </div>
                {/* Emoji */}
                <div className="text-lg sm:text-xl">{item?.emoji}</div>
                {/* Word (shown when active) */}
                {activeCard === index && (
                  <div className="mt-2 animate-[bounceIn_0.4s_ease-out]">
                    <div className={`text-xs font-extrabold ${scheme?.color}`}>{item?.word}</div>
                    <div className="text-xs text-muted-foreground mt-0.5" dir="rtl">{item?.arabic}</div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="text-center mt-8 reveal-up">
          <p className="text-muted-foreground text-sm">
            26 letters explored! · تم استكشاف 26 حرفاً ✨
          </p>
        </div>
      </div>
    </section>
  );
}