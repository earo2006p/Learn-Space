'use client';

import React, { useEffect, useRef } from 'react';

const steps = [
  {
    step: '01',
    emoji: '🚀',
    title: 'Choose Your Planet',
    titleAr: 'اختر كوكبك',
    description: 'Pick any subject — Arabic, English, Math, or Science — and blast off into your learning adventure!',
    gradient: 'from-purple-600/40 to-violet-700/20',
    borderColor: 'border-purple-500/50',
    textColor: 'text-purple-300',
    stepBg: 'bg-gradient-to-br from-purple-600 to-violet-600',
    glowColor: 'rgba(139,92,246,0.5)',
  },
  {
    step: '02',
    emoji: '🎮',
    title: 'Play & Discover',
    titleAr: 'العب واستكشف',
    description: 'Tap on cards, hear sounds, and see animations. Learning is a game here — every click is a reward!',
    gradient: 'from-yellow-500/40 to-orange-600/20',
    borderColor: 'border-yellow-400/50',
    textColor: 'text-yellow-300',
    stepBg: 'bg-gradient-to-br from-yellow-500 to-orange-500',
    glowColor: 'rgba(255,215,0,0.5)',
  },
  {
    step: '03',
    emoji: '⭐',
    title: 'Collect Stars',
    titleAr: 'اجمع النجوم',
    description: 'Complete lessons and earn glowing stars. Show parents your galaxy of achievements!',
    gradient: 'from-emerald-500/40 to-teal-600/20',
    borderColor: 'border-emerald-400/50',
    textColor: 'text-emerald-300',
    stepBg: 'bg-gradient-to-br from-emerald-500 to-teal-500',
    glowColor: 'rgba(0,255,136,0.5)',
  },
];

export default function HowItWorksSection() {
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
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-80 h-80 blob-english opacity-20" />
        <div className="absolute bottom-0 left-0 w-72 h-72 blob-math opacity-20" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-12 reveal-up">
          <div className="inline-flex items-center gap-2 bg-purple-900/50 border-2 border-purple-500/40 rounded-full px-5 py-2.5 mb-6">
            <span className="text-purple-300 text-base">🛸</span>
            <span className="text-purple-200 text-xs sm:text-sm font-extrabold uppercase tracking-widest">
              Mission Briefing
            </span>
          </div>
          <h2 className="text-section-lg font-extrabold text-white mb-4">
            How Your <span className="shimmer-text">Space Mission</span> Works
          </h2>
          <p className="text-purple-200 text-base sm:text-lg max-w-xl mx-auto font-medium">
            Three simple steps to become a Learning Space Explorer! 🌟
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {steps?.map((step, index) => (
            <div
              key={step?.step}
              className={`reveal-scale stagger-${index + 1} relative`}
            >
              {/* Connector line (desktop) */}
              {index < steps?.length - 1 && (
                <div className="hidden md:block absolute top-16 right-0 w-full h-0.5 bg-gradient-to-r from-purple-500/40 to-transparent z-0" style={{ right: '-50%' }} />
              )}

              <div
                className={`relative rounded-3xl p-6 sm:p-8 border-2 ${step?.borderColor} bg-gradient-to-br ${step?.gradient} hover:scale-105 transition-all duration-300 text-center overflow-hidden`}
                style={{ boxShadow: `0 4px 30px ${step.glowColor}25` }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 50px ${step.glowColor}50`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 30px ${step.glowColor}25`;
                }}
              >
                {/* Background glow */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-20 pointer-events-none"
                  style={{ background: step.glowColor }}
                />

                {/* Step number */}
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${step?.stepBg} mb-4 shadow-lg`}>
                  <span className="text-white text-xl font-extrabold">{step?.step}</span>
                </div>

                {/* Emoji */}
                <div className="text-6xl sm:text-7xl mb-4 float-medium inline-block drop-shadow-lg">
                  {step?.emoji}
                </div>

                {/* Title */}
                <h3 className={`text-xl sm:text-2xl font-extrabold ${step?.textColor} mb-1`}>
                  {step?.title}
                </h3>
                <p className="text-white/50 text-sm mb-3 font-bold">
                  {step?.titleAr}
                </p>

                {/* Description */}
                <p className="text-white/70 text-sm leading-relaxed font-medium">
                  {step?.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}