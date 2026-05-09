'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const words = [
{ arabic: 'قمر', english: 'Moon', emoji: '🌙', image: "https://images.unsplash.com/photo-1724440682359-d3f9280811df", alt: 'Bright full moon glowing against dark night sky', color: 'border-arabic/40', glow: 'glow-arabic', text: 'text-arabic', bg: 'bg-arabic/10' },
{ arabic: 'نجمة', english: 'Star', emoji: '⭐', image: "https://images.unsplash.com/photo-1730072436964-542b1b19776a", alt: 'Bright single star in deep blue night sky', color: 'border-math/40', glow: 'glow-math', text: 'text-math', bg: 'bg-math/10' },
{ arabic: 'سماء', english: 'Sky', emoji: '🌌', image: "https://images.unsplash.com/photo-1600368584127-56a0e401a2bf", alt: 'Colorful galaxy and stars in dark night sky', color: 'border-english/40', glow: 'glow-english', text: 'text-english', bg: 'bg-english/10' },
{ arabic: 'شمس', english: 'Sun', emoji: '☀️', image: "https://images.unsplash.com/photo-1620817134105-b4640a5fe82a", alt: 'Bright golden sun in blue sky with clouds', color: 'border-math/40', glow: 'glow-math', text: 'text-math', bg: 'bg-math/10' },
{ arabic: 'بحر', english: 'Sea', emoji: '🌊', image: "https://images.unsplash.com/photo-1641305430204-36790e67ca5e", alt: 'Turquoise ocean waves crashing on sandy beach', color: 'border-science/40', glow: 'glow-science', text: 'text-science', bg: 'bg-science/10' },
{ arabic: 'جبل', english: 'Mountain', emoji: '⛰️', image: "https://images.unsplash.com/photo-1692890093432-96dcdc5d1764", alt: 'Tall snow-capped mountain peak in clear sky', color: 'border-primary/40', glow: 'glow-primary', text: 'text-primary', bg: 'bg-primary/10' }];


export default function KalimatSection() {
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
    <section id="kalimat" ref={sectionRef} className="relative py-12 sm:py-16 px-4 sm:px-6">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-72 h-72 blob-arabic opacity-15" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10 reveal-up">
          <div className="inline-flex items-center gap-2 bg-arabic/10 border border-arabic/30 rounded-full px-4 py-2 mb-4">
            <span className="text-arabic">📝</span>
            <span className="text-arabic text-xs font-bold uppercase tracking-widest">الكلمات</span>
          </div>
          <h2 className="text-section-lg font-extrabold text-gradient-arabic mb-3">
            نتعلم الكلمات
          </h2>
          <p className="text-muted-foreground text-base">
            Learn Arabic words with pictures! · تعلم الكلمات العربية بالصور 🖼️
          </p>
        </div>

        {/* Word cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {words?.map((word, index) =>
          <div
            key={word?.arabic}
            className={`reveal-scale stagger-${Math.min(index % 3 + 1, 5)} glass-card rounded-3xl border ${word?.color} overflow-hidden interactive-card hover:${word?.glow}`}>
            
              {/* Image */}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <AppImage
                src={word?.image}
                alt={word?.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-card/20 to-transparent" />
                {/* Emoji overlay */}
                <div className="absolute top-3 right-3 text-3xl">{word?.emoji}</div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className={`text-3xl font-extrabold ${word?.text} mb-1`} dir="rtl">
                      {word?.arabic}
                    </h3>
                    <p className="text-muted-foreground text-sm font-semibold">{word?.english}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-2xl ${word?.bg} border ${word?.color} flex items-center justify-center text-2xl`}>
                    {word?.emoji}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}