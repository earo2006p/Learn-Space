'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const subjects = [
  {
    id: 'arabic',
    title: 'عربي',
    titleEn: 'Arabic',
    description: 'حروف، كلمات، وقصص ممتعة للأطفال',
    emoji: '🌙',
    gradient: 'from-pink-600/50 via-rose-600/30 to-purple-700/20',
    borderColor: 'border-pink-500/50',
    textColor: 'text-pink-300',
    glowColor: 'rgba(255,107,157,0.5)',
    badgeBg: 'bg-pink-500/20 border-pink-500/40 text-pink-300',
    href: '/arabic',
    topics: ['🔤 الحروف', '📝 كلمات', '📖 قصص'],
    colSpan: 'lg:col-span-1',
  },
  {
    id: 'english',
    title: 'English',
    titleEn: 'إنجليزي',
    description: 'ABC, vocabulary & simple sentences',
    emoji: '🔤',
    gradient: 'from-cyan-500/50 via-sky-600/30 to-blue-700/20',
    borderColor: 'border-cyan-400/50',
    textColor: 'text-cyan-300',
    glowColor: 'rgba(0,212,255,0.5)',
    badgeBg: 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300',
    href: '/english',
    topics: ['🔡 A-Z', '📚 Vocab', '💬 Sentences'],
    colSpan: 'lg:col-span-1',
  },
  {
    id: 'math',
    title: 'Math',
    titleEn: 'رياضيات',
    description: 'Numbers, addition & subtraction',
    emoji: '🔢',
    gradient: 'from-yellow-500/50 via-orange-500/30 to-amber-700/20',
    borderColor: 'border-yellow-400/50',
    textColor: 'text-yellow-300',
    glowColor: 'rgba(255,215,0,0.5)',
    badgeBg: 'bg-yellow-500/20 border-yellow-500/40 text-yellow-300',
    href: '/math',
    topics: ['🔢 Numbers', '➕ Addition', '➖ Subtract'],
    colSpan: 'lg:col-span-1',
  },
  {
    id: 'science',
    title: 'Science',
    titleEn: 'علوم',
    description: 'Animals, plants & the human body',
    emoji: '🔭',
    gradient: 'from-emerald-500/50 via-teal-600/30 to-green-700/20',
    borderColor: 'border-emerald-400/50',
    textColor: 'text-emerald-300',
    glowColor: 'rgba(0,255,136,0.5)',
    badgeBg: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300',
    href: '/',
    topics: ['🦁 Animals', '🌱 Plants', '🫀 Body'],
    colSpan: 'lg:col-span-2',
    wide: true,
  },
  {
    id: 'creative',
    title: 'Colors & Music',
    titleEn: 'ألوان وموسيقى',
    description: 'Shapes, colors & interactive music',
    emoji: '🎨',
    gradient: 'from-violet-600/50 via-purple-600/30 to-fuchsia-700/20',
    borderColor: 'border-violet-400/50',
    textColor: 'text-violet-300',
    glowColor: 'rgba(191,95,255,0.5)',
    badgeBg: 'bg-violet-500/20 border-violet-500/40 text-violet-300',
    href: '/',
    topics: ['🎨 Colors', '⭐ Shapes', '🎵 Music'],
    colSpan: 'lg:col-span-1',
  },
];

export default function SubjectsGrid() {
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
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    const elements = sectionRef?.current?.querySelectorAll('.reveal-up, .reveal-scale');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 blob-primary opacity-30" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 blob-arabic opacity-25" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16 reveal-up">
          <div className="inline-flex items-center gap-2 bg-purple-900/50 border-2 border-purple-500/40 rounded-full px-5 py-2.5 mb-6">
            <span className="text-yellow-400 text-base sparkle">⭐</span>
            <span className="text-purple-200 text-xs sm:text-sm font-extrabold uppercase tracking-widest">
              Choose Your Planet
            </span>
            <span className="text-yellow-400 text-base sparkle-delay-1">⭐</span>
          </div>
          <h2 className="text-section-lg font-extrabold text-white mb-4">
            <span className="text-gradient-rainbow">5 Worlds</span> to Explore! 🌍
          </h2>
          <p className="text-purple-200 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Each subject is a planet in your learning galaxy. Click any card to start your mission! 🚀
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {subjects?.map((subject, index) => (
            <Link
              key={subject?.id}
              href={subject?.href}
              className={`reveal-scale stagger-${Math.min(index + 1, 5)} ${subject?.colSpan} group`}
            >
              <div
                className={`relative h-full min-h-[220px] sm:min-h-[240px] rounded-3xl bg-gradient-to-br ${subject?.gradient} border-2 ${subject?.borderColor} overflow-hidden interactive-card transition-all duration-300`}
                style={{
                  boxShadow: `0 4px 30px ${subject.glowColor}30`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 50px ${subject.glowColor}60, 0 0 80px ${subject.glowColor}20`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 30px ${subject.glowColor}30`;
                }}
              >
                {/* Background star field */}
                <div className="absolute inset-0 star-field opacity-20" />

                {/* Glow orb */}
                <div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-30 pointer-events-none"
                  style={{ background: subject.glowColor }}
                />

                {/* Content */}
                <div className={`relative z-10 p-6 sm:p-8 flex flex-col h-full ${subject?.wide ? 'sm:flex-row sm:items-center sm:gap-8' : ''}`}>
                  {/* Emoji + title */}
                  <div className={subject?.wide ? 'sm:flex-shrink-0' : ''}>
                    <div className="text-6xl sm:text-7xl mb-4 inline-block float-medium drop-shadow-lg">
                      {subject?.emoji}
                    </div>
                    <h3 className={`text-card-title font-extrabold ${subject?.textColor} mb-1 drop-shadow-md`}>
                      {subject?.title}
                    </h3>
                    <p className="text-white/60 text-sm font-bold mb-3">
                      {subject?.titleEn}
                    </p>
                  </div>

                  {/* Description + topics */}
                  <div className="flex-1">
                    <p className="text-white/70 text-sm leading-relaxed mb-4 font-medium">
                      {subject?.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {subject?.topics?.map((topic) => (
                        <span
                          key={topic}
                          className={`${subject?.badgeBg} text-xs font-extrabold px-3 py-1.5 rounded-full border`}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className={`mt-4 flex items-center gap-2 ${subject?.textColor} text-sm font-extrabold ${subject?.wide ? 'sm:mt-0 sm:ml-auto sm:flex-shrink-0 sm:self-end' : 'self-end'}`}>
                    <span>Explore</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}