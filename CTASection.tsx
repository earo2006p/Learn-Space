'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function CTASection() {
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
      { threshold: 0.2 }
    );
    const elements = sectionRef?.current?.querySelectorAll('.reveal-up, .reveal-scale');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-[2.5rem] border-2 border-purple-500/40 p-8 sm:p-16 text-center overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(139,92,246,0.25) 0%, rgba(255,107,157,0.15) 50%, rgba(0,212,255,0.1) 100%)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 0 60px rgba(139,92,246,0.3), 0 0 120px rgba(139,92,246,0.1)',
          }}
        >
          {/* Background */}
          <div className="absolute inset-0 star-field opacity-50" />
          <div className="absolute inset-0 nebula-bg" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] blob-primary opacity-25" />

          {/* Orbiting decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-purple-500/15 orbit-ring pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-pink-500/10 orbit-ring-reverse pointer-events-none" />

          {/* Floating decorations */}
          <div className="absolute top-6 left-8 text-3xl sparkle pointer-events-none">🌟</div>
          <div className="absolute top-6 right-8 text-3xl sparkle-delay-1 pointer-events-none">⭐</div>
          <div className="absolute bottom-6 left-12 text-2xl sparkle-delay-2 pointer-events-none">✨</div>
          <div className="absolute bottom-6 right-12 text-2xl sparkle-delay-3 pointer-events-none">💫</div>

          {/* Content */}
          <div className="relative z-10">
            {/* Floating rocket */}
            <div className="text-8xl sm:text-9xl mb-6 inline-block float-slow drop-shadow-2xl">🚀</div>

            <div className="reveal-up">
              <h2 className="text-section-lg font-extrabold text-white mb-4">
                Ready for <span className="text-gradient-rainbow">Liftoff?</span> 🎉
              </h2>
              <p className="text-purple-200 text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
                Start your child&apos;s space learning adventure today. Arabic, English, Math &amp; Science — all in one galaxy! 🌟
              </p>
            </div>

            {/* CTA buttons */}
            <div className="reveal-scale stagger-2 flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Link
                href="/arabic"
                className="flex items-center gap-3 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white px-8 py-4 rounded-2xl font-extrabold text-base sm:text-lg transition-all duration-200 hover:scale-110 shadow-2xl shadow-pink-500/40 w-full sm:w-auto justify-center border border-pink-400/30"
              >
                <span className="text-2xl">🌙</span>
                <span>Start Arabic</span>
              </Link>
              <Link
                href="/math"
                className="flex items-center gap-3 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white px-8 py-4 rounded-2xl font-extrabold text-base sm:text-lg transition-all duration-200 hover:scale-110 shadow-2xl shadow-yellow-500/40 w-full sm:w-auto justify-center border border-yellow-400/30"
              >
                <span className="text-2xl">🔢</span>
                <span>Start Math</span>
              </Link>
              <Link
                href="/english"
                className="flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-sky-600 hover:from-cyan-400 hover:to-sky-500 text-white px-8 py-4 rounded-2xl font-extrabold text-base sm:text-lg transition-all duration-200 hover:scale-110 shadow-2xl shadow-cyan-500/40 w-full sm:w-auto justify-center border border-cyan-400/30"
              >
                <span className="text-2xl">🔤</span>
                <span>Start English</span>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="reveal-up stagger-3 flex items-center justify-center gap-4 sm:gap-6 flex-wrap text-purple-200 text-sm font-bold">
              <span className="flex items-center gap-1.5"><span className="text-yellow-400 text-base">⭐</span> Free to use</span>
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
              <span className="flex items-center gap-1.5"><span className="text-emerald-400 text-base">🛡️</span> Safe for kids</span>
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
              <span className="flex items-center gap-1.5"><span className="text-pink-400 text-base">🎨</span> No ads</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}