'use client';

import React, { useState, useEffect, useRef } from 'react';

const numbers = [
  { num: 0, arabic: 'صفر', emoji: '🌑', objects: [] },
  { num: 1, arabic: 'واحد', emoji: '🌟', objects: ['⭐'] },
  { num: 2, arabic: 'اثنان', emoji: '🌙', objects: ['🌙', '🌙'] },
  { num: 3, arabic: 'ثلاثة', emoji: '🚀', objects: ['🚀', '🚀', '🚀'] },
  { num: 4, arabic: 'أربعة', emoji: '🪐', objects: ['🪐', '🪐', '🪐', '🪐'] },
  { num: 5, arabic: 'خمسة', emoji: '⭐', objects: ['⭐', '⭐', '⭐', '⭐', '⭐'] },
  { num: 6, arabic: 'ستة', emoji: '🌍', objects: ['🌍', '🌍', '🌍', '🌍', '🌍', '🌍'] },
  { num: 7, arabic: 'سبعة', emoji: '🛸', objects: ['🛸', '🛸', '🛸', '🛸', '🛸', '🛸', '🛸'] },
  { num: 8, arabic: 'ثمانية', emoji: '🌠', objects: ['🌠', '🌠', '🌠', '🌠', '🌠', '🌠', '🌠', '🌠'] },
  { num: 9, arabic: 'تسعة', emoji: '🌌', objects: ['🌌', '🌌', '🌌', '🌌', '🌌', '🌌', '🌌', '🌌', '🌌'] },
  { num: 10, arabic: 'عشرة', emoji: '🎆', objects: ['🎆', '🎆', '🎆', '🎆', '🎆', '🎆', '🎆', '🎆', '🎆', '🎆'] },
];

const colors = [
  'text-arabic', 'text-english', 'text-math', 'text-science', 'text-creative',
  'text-primary', 'text-arabic', 'text-english', 'text-math', 'text-science', 'text-creative',
];
const borders = [
  'border-arabic/30', 'border-english/30', 'border-math/30', 'border-science/30', 'border-creative/30',
  'border-primary/30', 'border-arabic/30', 'border-english/30', 'border-math/30', 'border-science/30', 'border-creative/30',
];
const bgs = [
  'bg-arabic/10', 'bg-english/10', 'bg-math/10', 'bg-science/10', 'bg-creative/10',
  'bg-primary/10', 'bg-arabic/10', 'bg-english/10', 'bg-math/10', 'bg-science/10', 'bg-creative/10',
];

export default function NumbersSection() {
  const [activeNum, setActiveNum] = useState<number | null>(null);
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
    <section id="numbers" ref={sectionRef} className="relative py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 reveal-up">
          <div className="inline-flex items-center gap-2 bg-math/10 border border-math/30 rounded-full px-4 py-2 mb-4">
            <span className="text-math">🔢</span>
            <span className="text-math text-xs font-bold uppercase tracking-widest">الأرقام · Numbers</span>
          </div>
          <h2 className="text-section-lg font-extrabold text-gradient-math mb-3">
            Numbers 0 – 10
          </h2>
          <p className="text-muted-foreground text-base">
            Tap a number to count the space objects! · انقر على رقم لتعد الأشياء 👆
          </p>
        </div>

        {/* Number grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4">
          {numbers?.map((item, index) => (
            <button
              key={item?.num}
              onClick={() => setActiveNum(activeNum === item?.num ? null : item?.num)}
              className={`reveal-scale stagger-${Math.min((index % 5) + 1, 5)} number-bubble glass-card rounded-2xl border ${borders?.[index]} p-4 sm:p-5 text-center transition-all duration-300 cursor-pointer ${
                activeNum === item?.num ? `${bgs?.[index]} scale-110 shadow-xl` : ''
              }`}
            >
              {/* Number */}
              <div className={`text-4xl sm:text-5xl font-extrabold ${colors?.[index]} mb-2 leading-none`}>
                {item?.num}
              </div>

              {/* Arabic name */}
              <div className="text-xs font-bold text-muted-foreground mb-2" dir="rtl">
                {item?.arabic}
              </div>

              {/* Emoji */}
              <div className="text-xl">{item?.emoji}</div>

              {/* Objects count (shown when active) */}
              {activeNum === item?.num && item?.objects?.length > 0 && (
                <div className="mt-3 animate-[bounceIn_0.4s_ease-out]">
                  <div className="flex flex-wrap justify-center gap-0.5 max-w-[100px] mx-auto">
                    {item?.objects?.map((obj, i) => (
                      <span key={i} className="text-base" style={{ animationDelay: `${i * 0.05}s` }}>
                        {obj}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {activeNum === item?.num && item?.num === 0 && (
                <div className="mt-3 animate-[bounceIn_0.4s_ease-out]">
                  <p className="text-xs text-muted-foreground">Empty! · فارغ</p>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}