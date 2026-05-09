'use client';

import React from 'react';


export default function ArabicHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center pt-20 pb-12 overflow-hidden">
      <div className="absolute inset-0 star-field" />
      <div className="absolute inset-0 subject-hero-arabic" />
      <div className="absolute top-1/4 left-1/4 w-80 h-80 blob-arabic opacity-40 animate-[floatSlow_7s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/4 right-1/3 w-64 h-64 blob-primary opacity-25 animate-[floatMedium_5s_ease-in-out_1s_infinite]" />
      {/* Floating Arabic letters */}
      {['أ', 'ب', 'ت', 'ث', 'ج']?.map((letter, i) => (
        <div
          key={letter}
          className="absolute text-arabic/20 font-extrabold pointer-events-none select-none"
          style={{
            fontSize: `${3 + (i % 3)}rem`,
            top: `${15 + i * 15}%`,
            left: `${5 + i * 18}%`,
            animationDelay: `${i * 0.4}s`,
          }}
        >
          <span className="float-slow">{letter}</span>
        </div>
      ))}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <div
          className="inline-flex items-center gap-2 bg-arabic/10 border border-arabic/30 rounded-full px-4 py-2 mb-6"
          style={{ animation: 'slideInBlur 0.8s ease-out 0.2s both' }}
        >
          <span className="text-arabic">🌙</span>
          <span className="text-arabic text-xs sm:text-sm font-bold uppercase tracking-widest">
            Arabic · عربي
          </span>
        </div>

        <h1
          className="text-hero-xl font-extrabold text-foreground mb-4"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.4s both' }}
        >
          <span className="text-gradient-arabic">نتعلم العربية</span>
          <span className="block text-foreground/80 text-4xl sm:text-5xl mt-2">Let's Learn Arabic!</span>
        </h1>

        <p
          className="text-muted-foreground text-base sm:text-lg mb-8"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.6s both' }}
        >
          حروف، كلمات وقصص ممتعة — Letters, words & fun stories for young learners 🌟
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.8s both' }}
        >
          <a
            href="#huruf"
            className="flex items-center gap-2 bg-arabic hover:opacity-90 text-white px-6 py-3 rounded-2xl font-extrabold text-base transition-all hover:scale-105 shadow-lg shadow-arabic/30 w-full sm:w-auto justify-center"
          >
            <span>🌙</span> الحروف
          </a>
          <a
            href="#kalimat"
            className="flex items-center gap-2 glass-card border border-arabic/30 text-arabic px-6 py-3 rounded-2xl font-bold text-base transition-all hover:scale-105 w-full sm:w-auto justify-center"
          >
            <span>📝</span> الكلمات
          </a>
          <a
            href="#qisas"
            className="flex items-center gap-2 glass-card border border-arabic/30 text-arabic px-6 py-3 rounded-2xl font-bold text-base transition-all hover:scale-105 w-full sm:w-auto justify-center"
          >
            <span>📖</span> القصص
          </a>
        </div>
      </div>
    </section>
  );
}