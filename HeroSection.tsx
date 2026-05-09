'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const floatingPlanets = [
  {
    id: 'arabic',
    emoji: '🌙',
    label: 'عربي',
    sublabel: 'Arabic',
    color: 'from-pink-500 to-rose-600',
    border: 'border-pink-400/60',
    glow: 'glow-arabic',
    href: '/arabic',
    size: 'w-28 h-28 sm:w-40 sm:h-40',
    position: 'top-[12%] left-[4%] sm:left-[7%]',
    float: 'float-slow',
    delay: '0s',
    ring: 'rgba(255,107,157,0.4)',
  },
  {
    id: 'english',
    emoji: '🔤',
    label: 'English',
    sublabel: 'إنجليزي',
    color: 'from-cyan-400 to-sky-600',
    border: 'border-cyan-400/60',
    glow: 'glow-english',
    href: '/english',
    size: 'w-24 h-24 sm:w-36 sm:h-36',
    position: 'top-[8%] right-[5%] sm:right-[9%]',
    float: 'float-medium',
    delay: '1s',
    ring: 'rgba(0,212,255,0.4)',
  },
  {
    id: 'math',
    emoji: '🔢',
    label: 'Math',
    sublabel: 'رياضيات',
    color: 'from-yellow-400 to-orange-500',
    border: 'border-yellow-400/60',
    glow: 'glow-math',
    href: '/math',
    size: 'w-24 h-24 sm:w-32 sm:h-32',
    position: 'bottom-[22%] left-[3%] sm:left-[5%]',
    float: 'float-fast',
    delay: '0.5s',
    ring: 'rgba(255,215,0,0.4)',
  },
  {
    id: 'science',
    emoji: '🔭',
    label: 'Science',
    sublabel: 'علوم',
    color: 'from-emerald-400 to-teal-600',
    border: 'border-emerald-400/60',
    glow: 'glow-science',
    href: '/',
    size: 'w-20 h-20 sm:w-32 sm:h-32',
    position: 'bottom-[18%] right-[3%] sm:right-[7%]',
    float: 'float-slow',
    delay: '1.5s',
    ring: 'rgba(0,255,136,0.4)',
  },
];

const confettiItems = [
  { emoji: '⭐', top: '15%', left: '18%', delay: '0s', size: 'text-2xl' },
  { emoji: '🌟', top: '25%', right: '22%', delay: '0.5s', size: 'text-xl' },
  { emoji: '✨', top: '55%', left: '12%', delay: '1s', size: 'text-lg' },
  { emoji: '💫', top: '70%', right: '18%', delay: '1.5s', size: 'text-2xl' },
  { emoji: '🎈', top: '35%', left: '8%', delay: '0.3s', size: 'text-xl' },
  { emoji: '🎉', top: '80%', left: '25%', delay: '0.8s', size: 'text-lg' },
  { emoji: '🌈', top: '10%', right: '35%', delay: '1.2s', size: 'text-xl' },
  { emoji: '🎊', top: '65%', right: '10%', delay: '0.6s', size: 'text-lg' },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const mx = (clientX / innerWidth - 0.5) * 2;
      const my = (clientY / innerHeight - 0.5) * 2;
      const planets = heroRef.current.querySelectorAll<HTMLElement>('.parallax-planet');
      planets.forEach((planet, i) => {
        const depth = (i % 3) * 0.4 + 0.3;
        planet.style.transform = `translate(${mx * 15 * depth}px, ${my * 12 * depth}px)`;
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-12 overflow-hidden noise-overlay"
    >
      {/* Deep space background */}
      <div className="absolute inset-0 star-field" />
      <div className="absolute inset-0 nebula-bg" />

      {/* Animated blobs - more vibrant */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] blob-primary opacity-70 animate-[floatSlow_8s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 blob-arabic opacity-50 animate-[floatMedium_6s_ease-in-out_2s_infinite]" />
      <div className="absolute top-1/2 right-1/3 w-80 h-80 blob-english opacity-40 animate-[floatFast_5s_ease-in-out_1s_infinite]" />
      <div className="absolute bottom-1/3 left-1/3 w-72 h-72 blob-math opacity-35 animate-[floatSlow_7s_ease-in-out_3s_infinite]" />

      {/* Orbit rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-[700px] h-[700px] sm:w-[900px] sm:h-[900px] rounded-full border border-primary/10 orbit-ring" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] sm:w-[600px] sm:h-[600px] rounded-full border border-arabic/10 orbit-ring-reverse" />
      </div>

      {/* Floating confetti emojis */}
      {confettiItems.map((item, i) => (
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

      {/* Floating planet cards */}
      {floatingPlanets.map((planet) => (
        <Link
          key={planet.id}
          href={planet.href}
          className={`parallax-planet absolute ${planet.position} ${planet.float} ${planet.size} z-10`}
          style={{ animationDelay: planet.delay }}
        >
          <div
            className={`w-full h-full rounded-3xl bg-gradient-to-br ${planet.color} ${planet.glow} border-2 ${planet.border} flex flex-col items-center justify-center gap-1.5 transition-all duration-300 hover:scale-115 cursor-pointer relative overflow-hidden`}
            style={{ boxShadow: `0 0 30px ${planet.ring}, 0 0 60px ${planet.ring}` }}
          >
            {/* Pulse ring */}
            <div className="absolute inset-0 rounded-3xl border-2 border-white/20 pulse-ring" />
            <span className="text-4xl sm:text-5xl drop-shadow-lg">{planet.emoji}</span>
            <span className="text-white font-extrabold text-xs sm:text-sm drop-shadow-md">{planet.label}</span>
            <span className="text-white/80 font-bold text-[10px] sm:text-xs">{planet.sublabel}</span>
          </div>
        </Link>
      ))}

      {/* Hero content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-md border-2 border-primary/40 rounded-full px-5 py-2.5 mb-8"
          style={{ animation: 'slideInBlur 0.8s ease-out 0.3s both' }}
        >
          <span className="text-yellow-400 text-base sparkle">⭐</span>
          <span className="text-purple-200 text-xs sm:text-sm font-extrabold uppercase tracking-widest">
            Space Learning Adventure
          </span>
          <span className="text-yellow-400 text-base sparkle-delay-1">⭐</span>
        </div>

        {/* Main headline */}
        <h1
          className="text-hero-xl font-extrabold text-foreground mb-6"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.5s both' }}
        >
          <span className="block text-gradient-rainbow">Learn. Play.</span>
          <span className="block shimmer-text">Explore the Universe!</span>
        </h1>

        {/* Sub copy */}
        <p
          className="text-purple-200 text-base sm:text-lg md:text-xl font-bold leading-relaxed max-w-2xl mx-auto mb-10"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.7s both' }}
        >
          A magical space adventure for kids <strong className="text-yellow-300">KG to Grade 3</strong> —
          Arabic, English, Math &amp; Science with sounds, animations &amp; colors! 🚀
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animation: 'slideInBlur 0.9s ease-out 0.9s both' }}
        >
          <Link
            href="/arabic"
            className="flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-2xl font-extrabold text-base sm:text-lg transition-all duration-200 hover:scale-110 shadow-2xl shadow-purple-500/50 w-full sm:w-auto justify-center border-2 border-purple-400/50"
          >
            <span className="text-2xl">🚀</span>
            <span>Start Your Adventure!</span>
          </Link>
          <Link
            href="/math"
            className="flex items-center gap-3 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white px-8 py-4 rounded-2xl font-extrabold text-base sm:text-lg transition-all duration-200 hover:scale-110 shadow-2xl shadow-yellow-500/40 w-full sm:w-auto justify-center border-2 border-yellow-400/50"
          >
            <span className="text-2xl">🔢</span>
            <span>Explore Subjects</span>
          </Link>
        </div>

        {/* Age badges */}
        <div
          className="flex items-center justify-center gap-3 mt-8 flex-wrap"
          style={{ animation: 'slideInBlur 0.9s ease-out 1.1s both' }}
        >
          {[
            { label: 'KG', color: 'from-pink-500 to-rose-500', shadow: 'shadow-pink-500/40' },
            { label: 'Grade 1', color: 'from-cyan-500 to-blue-500', shadow: 'shadow-cyan-500/40' },
            { label: 'Grade 2', color: 'from-yellow-500 to-orange-500', shadow: 'shadow-yellow-500/40' },
            { label: 'Grade 3', color: 'from-emerald-500 to-teal-500', shadow: 'shadow-emerald-500/40' },
          ].map((grade, i) => (
            <span
              key={grade.label}
              className={`bg-gradient-to-r ${grade.color} text-white text-xs sm:text-sm font-extrabold px-4 py-2 rounded-full shadow-lg ${grade.shadow} border border-white/20`}
              style={{ animationDelay: `${1.2 + i * 0.1}s` }}
            >
              {grade.label}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-purple-300 animate-bounce">
        <span className="text-xs font-bold">Scroll to explore ✨</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}