'use client';

import React from 'react';

export default function MathHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center pt-20 pb-12 overflow-hidden">
      <div className="absolute inset-0 star-field" />
      <div className="absolute inset-0 subject-hero-math" />
      <div className="absolute top-1/4 right-1/4 w-80 h-80 blob-math opacity-40 animate-[floatSlow_7s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/3 left-1/3 w-64 h-64 blob-primary opacity-25 animate-[floatMedium_5s_ease-in-out_1s_infinite]" />
      {/* Floating numbers */}
      {['1', '2', '3', '+', '=']?.map((num, i) => (
        <div
          key={num}
          className="absolute text-math/15 font-extrabold pointer-events-none select-none"
          style={{
            fontSize: `${4 + (i % 3)}rem`,
            top: `${10 + i * 16}%`,
            right: `${5 + i * 17}%`,
            animationDelay: `${i * 0.5}s`,
          }}
        >
          <span className="float-slow">{num}</span>
        </div>
      ))}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <div
          className="inline-flex items-center gap-2 bg-math/10 border border-math/30 rounded-full px-4 py-2 mb-6"
          style={{ animation: 'slideInBlur 0.8s ease-out 0.2s both' }}
        >
          <span className="text-math">🔢</span>
          <span className="text-math text-xs sm:text-sm font-bold uppercase tracking-widest">
            Math · رياضيات
          </span>
        </div>

        <h1
          className="text-hero-xl font-extrabold text-foreground mb-4"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.4s both' }}
        >
          <span className="text-gradient-math">Fun with Numbers!</span>
          <span className="block text-foreground/80 text-4xl sm:text-5xl mt-2">الأرقام ممتعة 🔢</span>
        </h1>

        <p
          className="text-muted-foreground text-base sm:text-lg mb-8"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.6s both' }}
        >
          Numbers, addition & subtraction — made fun with space adventures! 🚀
          أرقام، جمع وطرح بطريقة ممتعة!
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.8s both' }}
        >
          <a
            href="#numbers"
            className="flex items-center gap-2 bg-math hover:opacity-90 text-accent-foreground px-6 py-3 rounded-2xl font-extrabold text-base transition-all hover:scale-105 shadow-lg shadow-math/30 w-full sm:w-auto justify-center"
          >
            <span>🔢</span> Numbers
          </a>
          <a
            href="#addition"
            className="flex items-center gap-2 glass-card border border-math/30 text-math px-6 py-3 rounded-2xl font-bold text-base transition-all hover:scale-105 w-full sm:w-auto justify-center"
          >
            <span>➕</span> Addition
          </a>
          <a
            href="#subtraction"
            className="flex items-center gap-2 glass-card border border-math/30 text-math px-6 py-3 rounded-2xl font-bold text-base transition-all hover:scale-105 w-full sm:w-auto justify-center"
          >
            <span>➖</span> Subtraction
          </a>
        </div>
      </div>
    </section>
  );
}