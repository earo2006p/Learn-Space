'use client';

import React, { useState } from 'react';
import { SUPPORTED_LANGUAGES, LanguageOption, Language } from '@/lib/i18n';

interface LanguageSelectScreenProps {
  onSelect: (lang: Language) => void;
}

const floatingDecorations = [
  { emoji: '⭐', top: '8%', left: '5%', delay: '0s', size: 'text-3xl' },
  { emoji: '🌟', top: '12%', right: '8%', delay: '0.4s', size: 'text-2xl' },
  { emoji: '🎈', top: '75%', left: '4%', delay: '0.8s', size: 'text-3xl' },
  { emoji: '🎉', top: '80%', right: '6%', delay: '1.2s', size: 'text-2xl' },
  { emoji: '✨', top: '45%', left: '2%', delay: '0.6s', size: 'text-xl' },
  { emoji: '💫', top: '50%', right: '3%', delay: '1s', size: 'text-xl' },
  { emoji: '🌈', top: '20%', left: '50%', delay: '0.2s', size: 'text-2xl' },
  { emoji: '🎊', top: '88%', left: '45%', delay: '1.4s', size: 'text-xl' },
];

export default function LanguageSelectScreen({ onSelect }: LanguageSelectScreenProps) {
  const [hovered, setHovered] = useState<Language | null>(null);
  const [selected, setSelected] = useState<Language | null>(null);

  function handleSelect(lang: Language) {
    setSelected(lang);
    setTimeout(() => onSelect(lang), 500);
  }

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center star-field nebula-bg overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-purple-600/20 blur-3xl float-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-pink-500/15 blur-3xl float-medium pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-cyan-400/15 blur-3xl float-fast pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/3 w-72 h-72 rounded-full bg-yellow-400/10 blur-3xl float-slow pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Floating decorations */}
      {floatingDecorations.map((item, i) => (
        <div
          key={i}
          className={`absolute ${item.size} float-medium pointer-events-none sparkle`}
          style={{
            top: item.top,
            left: (item as any).left,
            right: (item as any).right,
            animationDelay: item.delay,
          }}
        >
          {item.emoji}
        </div>
      ))}

      {/* Floating stars */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(16)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full twinkle"
            style={{
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              background: ['#FF6B9D', '#00D4FF', '#FFD700', '#00FF88', '#BF5FFF'][i % 5],
              left: `${5 + i * 6}%`,
              top: `${8 + (i % 6) * 15}%`,
              animationDelay: `${i * 0.25}s`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 text-center mb-8 px-4">
        <div className="text-6xl mb-4 float-medium inline-block">🚀</div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground mb-3 leading-tight">
          <span className="text-gradient-rainbow">Learn</span>
          <span className="shimmer-text">Space</span>
        </h1>
        <p className="text-purple-200 text-base sm:text-lg font-bold max-w-sm mx-auto leading-relaxed">
          Choose your language to begin the adventure! 🌍
          <br />
          <span className="text-sm text-purple-300 font-medium opacity-80">اختر لغتك لتبدأ المغامرة</span>
        </p>
      </div>

      {/* Language Grid */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-4 px-6 w-full max-w-2xl">
        {SUPPORTED_LANGUAGES.map((lang: LanguageOption, idx: number) => {
          const isHovered = hovered === lang.code;
          const isSelected = selected === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              onMouseEnter={() => setHovered(lang.code)}
              onMouseLeave={() => setHovered(null)}
              className={`
                relative group rounded-3xl p-5 flex flex-col items-center gap-3
                transition-all duration-300 cursor-pointer border-2 overflow-hidden
                ${isSelected
                  ? 'scale-90 opacity-50 border-white/30'
                  : isHovered
                  ? 'scale-110 shadow-2xl border-white/50'
                  : 'border-white/20 hover:border-white/40'
                }
              `}
              style={{
                background: isHovered
                  ? `linear-gradient(135deg, ${lang.color}40, ${lang.color}20)`
                  : 'rgba(22, 13, 56, 0.75)',
                backdropFilter: 'blur(20px)',
                boxShadow: isHovered
                  ? `0 0 50px ${lang.color}60, 0 0 100px ${lang.color}25, 0 20px 40px rgba(0,0,0,0.4)`
                  : '0 4px 20px rgba(0,0,0,0.3)',
                animationDelay: `${idx * 0.08}s`,
              }}
              dir={lang.dir}
            >
              {/* Animated background gradient */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"
                style={{
                  background: `radial-gradient(ellipse at center, ${lang.color}25 0%, transparent 70%)`,
                }}
              />

              {/* Flag - bigger */}
              <span className="text-5xl sm:text-6xl relative z-10 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6 inline-block">
                {lang.flag}
              </span>

              {/* Native name */}
              <span
                className="text-xl sm:text-2xl font-extrabold relative z-10 transition-all duration-200"
                style={{ color: isHovered ? lang.color : '#F8F4FF' }}
              >
                {lang.nativeName}
              </span>

              {/* English name */}
              <span className="text-xs text-purple-300 relative z-10 font-bold tracking-wide uppercase">
                {lang.name}
              </span>

              {/* Selected checkmark */}
              {isSelected && (
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
              )}

              {/* Hover sparkle */}
              {isHovered && (
                <div className="absolute top-2 left-2 text-yellow-400 text-sm sparkle">✨</div>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer hint */}
      <p className="relative z-10 mt-8 text-purple-400/70 text-xs text-center px-4 font-medium">
        You can change your language anytime • يمكنك تغيير اللغة في أي وقت
      </p>
    </div>
  );
}
