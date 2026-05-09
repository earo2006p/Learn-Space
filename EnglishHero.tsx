'use client';

import React from 'react';

export default function EnglishHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center pt-20 pb-12 overflow-hidden">
      <div className="absolute inset-0 star-field" />
      <div className="absolute inset-0 subject-hero-english" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 blob-english opacity-35 animate-[floatSlow_7s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 blob-primary opacity-25 animate-[floatMedium_5s_ease-in-out_1.5s_infinite]" />
      {/* Floating letters */}
      {['A', 'B', 'C', 'D', 'E']?.map((letter, i) => (
        <div
          key={letter}
          className="absolute text-english/15 font-extrabold pointer-events-none select-none"
          style={{
            fontSize: `${3.5 + (i % 3)}rem`,
            top: `${12 + i * 14}%`,
            left: `${4 + i * 19}%`,
            animationDelay: `${i * 0.4}s`,
          }}
        >
          <span className="float-slow">{letter}</span>
        </div>
      ))}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <div
          className="inline-flex items-center gap-2 bg-english/10 border border-english/30 rounded-full px-4 py-2 mb-6"
          style={{ animation: 'slideInBlur 0.8s ease-out 0.2s both' }}
        >
          <span className="text-english">🔤</span>
          <span className="text-english text-xs sm:text-sm font-bold uppercase tracking-widest">
            English · إنجليزي
          </span>
        </div>

        <h1
          className="text-hero-xl font-extrabold text-foreground mb-4"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.4s both' }}
        >
          <span className="text-gradient-english">Learn English!</span>
          <span className="block text-foreground/80 text-4xl sm:text-5xl mt-2">تعلم الإنجليزية 🔤</span>
        </h1>

        <p
          className="text-muted-foreground text-base sm:text-lg mb-8"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.6s both' }}
        >
          ABC alphabet, fun vocabulary & simple sentences for young explorers! 🚀
          حروف ABC، مفردات ممتعة وجمل بسيطة!
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.8s both' }}
        >
          <a
            href="#alphabet"
            className="flex items-center gap-2 bg-english hover:opacity-90 text-white px-6 py-3 rounded-2xl font-extrabold text-base transition-all hover:scale-105 shadow-lg shadow-english/30 w-full sm:w-auto justify-center"
          >
            <span>🔤</span> ABC Alphabet
          </a>
          <a
            href="#vocabulary"
            className="flex items-center gap-2 glass-card border border-english/30 text-english px-6 py-3 rounded-2xl font-bold text-base transition-all hover:scale-105 w-full sm:w-auto justify-center"
          >
            <span>📚</span> Vocabulary
          </a>
          <a
            href="#sentences"
            className="flex items-center gap-2 glass-card border border-english/30 text-english px-6 py-3 rounded-2xl font-bold text-base transition-all hover:scale-105 w-full sm:w-auto justify-center"
          >
            <span>💬</span> Sentences
          </a>
        </div>
      </div>
    </section>
  );
}