'use client';

import React, { useState, useEffect, useRef } from 'react';

const sentences = [
  {
    sentence: 'The rocket flies to the moon.',
    arabic: 'الصاروخ يطير إلى القمر.',
    words: ['The', 'rocket', 'flies', 'to', 'the', 'moon.'],
    emoji: '🚀🌙',
    color: 'text-english',
    bg: 'bg-english/10',
    border: 'border-english/30',
    keyWords: ['rocket', 'moon'],
  },
  {
    sentence: 'I see a big yellow star.',
    arabic: 'أرى نجمة صفراء كبيرة.',
    words: ['I', 'see', 'a', 'big', 'yellow', 'star.'],
    emoji: '👀⭐',
    color: 'text-math',
    bg: 'bg-math/10',
    border: 'border-math/30',
    keyWords: ['big', 'yellow', 'star'],
  },
  {
    sentence: 'The cat is on the planet.',
    arabic: 'القطة على الكوكب.',
    words: ['The', 'cat', 'is', 'on', 'the', 'planet.'],
    emoji: '🐱🪐',
    color: 'text-primary',
    bg: 'bg-primary/10',
    border: 'border-primary/30',
    keyWords: ['cat', 'planet'],
  },
  {
    sentence: 'We love to learn every day.',
    arabic: 'نحن نحب التعلم كل يوم.',
    words: ['We', 'love', 'to', 'learn', 'every', 'day.'],
    emoji: '💖📚',
    color: 'text-arabic',
    bg: 'bg-arabic/10',
    border: 'border-arabic/30',
    keyWords: ['love', 'learn'],
  },
  {
    sentence: 'The blue sky has many stars.',
    arabic: 'السماء الزرقاء فيها نجوم كثيرة.',
    words: ['The', 'blue', 'sky', 'has', 'many', 'stars.'],
    emoji: '🌌✨',
    color: 'text-science',
    bg: 'bg-science/10',
    border: 'border-science/30',
    keyWords: ['blue', 'sky', 'stars'],
  },
  {
    sentence: 'My spaceship is very fast.',
    arabic: 'مركبتي الفضائية سريعة جداً.',
    words: ['My', 'spaceship', 'is', 'very', 'fast.'],
    emoji: '🛸💨',
    color: 'text-creative',
    bg: 'bg-creative/10',
    border: 'border-creative/30',
    keyWords: ['spaceship', 'fast'],
  },
];

export default function SentencesSection() {
  const [activeSentence, setActiveSentence] = useState<number | null>(null);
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
    <section id="sentences" ref={sectionRef} className="relative py-12 sm:py-16 px-4 sm:px-6 pb-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-80 h-80 blob-english opacity-15" />
        <div className="absolute top-0 left-1/3 w-64 h-64 blob-primary opacity-10" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10 reveal-up">
          <div className="inline-flex items-center gap-2 bg-english/10 border border-english/30 rounded-full px-4 py-2 mb-4">
            <span className="text-english">💬</span>
            <span className="text-english text-xs font-bold uppercase tracking-widest">Sentences · جمل</span>
          </div>
          <h2 className="text-section-lg font-extrabold text-gradient-english mb-3">
            Simple Sentences
          </h2>
          <p className="text-muted-foreground text-base">
            Read and understand! Tap to reveal the Arabic translation · انقر لترى الترجمة 🌟
          </p>
        </div>

        {/* Sentence cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {sentences?.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveSentence(activeSentence === index ? null : index)}
              className={`reveal-scale stagger-${Math.min((index % 3) + 1, 5)} text-left glass-card rounded-3xl border ${item?.border} p-6 transition-all duration-300 interactive-card ${
                activeSentence === index ? `${item?.bg}` : ''
              }`}
            >
              {/* Emoji */}
              <div className="text-3xl sm:text-4xl mb-4 float-medium inline-block">
                {item?.emoji}
              </div>

              {/* Sentence words */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {item?.words?.map((word, wi) => {
                  const cleanWord = word?.replace('.', '');
                  const isKey = item?.keyWords?.includes(cleanWord);
                  return (
                    <span
                      key={wi}
                      className={`text-base sm:text-lg font-bold px-2 py-0.5 rounded-lg transition-all ${
                        isKey
                          ? `${item?.bg} ${item?.color} border ${item?.border}`
                          : 'text-foreground'
                      }`}
                    >
                      {word}
                    </span>
                  );
                })}
              </div>

              {/* Arabic translation (revealed on tap) */}
              {activeSentence === index ? (
                <div className="animate-[bounceIn_0.4s_ease-out]">
                  <div className={`${item?.bg} border ${item?.border} rounded-2xl p-3`}>
                    <p className={`text-sm font-extrabold ${item?.color} text-right`} dir="rtl">
                      🌙 {item?.arabic}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    Tap again to hide · انقر مرة أخرى للإخفاء
                  </p>
                </div>
              ) : (
                <div className={`inline-flex items-center gap-2 ${item?.bg} border ${item?.border} rounded-full px-3 py-1.5`}>
                  <span className="text-xs">🌙</span>
                  <span className={`text-xs font-bold ${item?.color}`}>Tap for Arabic!</span>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Encouragement banner */}
        <div className="mt-12 reveal-up">
          <div className="glass-card rounded-3xl border border-english/30 p-6 sm:p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 star-field opacity-20" />
            <div className="relative z-10">
              <div className="text-4xl sm:text-5xl mb-3 float-slow inline-block">🎓</div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-gradient-english mb-2">
                You are a Language Explorer!
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base">
                أنت مستكشف لغوي رائع! Keep learning — the universe is full of words! 🌌
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}