'use client';

import React, { useState, useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const vocabSets = [
{
  category: 'Space',
  categoryAr: 'الفضاء',
  emoji: '🚀',
  color: 'text-primary',
  bg: 'bg-primary/10',
  border: 'border-primary/30',
  words: [
  { word: 'Star', arabic: 'نجمة', emoji: '⭐', image: "https://images.unsplash.com/photo-1676232531082-119c73ebd5ac", alt: 'Single bright star glowing in dark night sky' },
  { word: 'Moon', arabic: 'قمر', emoji: '🌙', image: "https://images.unsplash.com/photo-1724440682359-d3f9280811df", alt: 'Full moon glowing white against dark sky' },
  { word: 'Planet', arabic: 'كوكب', emoji: '🪐', image: "https://images.unsplash.com/photo-1701486485363-9d328ff5758a", alt: 'Colorful planet with rings in outer space' }]

},
{
  category: 'Animals',
  categoryAr: 'الحيوانات',
  emoji: '🦁',
  color: 'text-science',
  bg: 'bg-science/10',
  border: 'border-science/30',
  words: [
  { word: 'Lion', arabic: 'أسد', emoji: '🦁', image: "https://images.unsplash.com/photo-1669557373609-7fde7512c86e", alt: 'Majestic lion with golden mane in savanna' },
  { word: 'Elephant', arabic: 'فيل', emoji: '🐘', image: "https://images.unsplash.com/photo-1591997845019-ba98ffb310d2", alt: 'Large grey elephant walking in grassland' },
  { word: 'Butterfly', arabic: 'فراشة', emoji: '🦋', image: "https://images.unsplash.com/photo-1650882010417-3e24f2a2f90e", alt: 'Colorful butterfly with orange wings on flower' }]

},
{
  category: 'Colors',
  categoryAr: 'الألوان',
  emoji: '🎨',
  color: 'text-arabic',
  bg: 'bg-arabic/10',
  border: 'border-arabic/30',
  words: [
  { word: 'Red', arabic: 'أحمر', emoji: '🔴', image: "https://images.unsplash.com/photo-1732886606920-1f02f6665e94", alt: 'Vibrant red roses in full bloom' },
  { word: 'Blue', arabic: 'أزرق', emoji: '🔵', image: "https://images.unsplash.com/photo-1690521240925-b322552959ad", alt: 'Deep blue ocean water with gentle waves' },
  { word: 'Yellow', arabic: 'أصفر', emoji: '💛', image: "https://images.unsplash.com/photo-1572884057079-f06fc8cf5283", alt: 'Bright yellow sunflowers in sunny field' }]

}];


export default function VocabularySection() {
  const [activeSet, setActiveSet] = useState(0);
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

  const currentSet = vocabSets?.[activeSet];

  return (
    <section id="vocabulary" ref={sectionRef} className="relative py-12 sm:py-16 px-4 sm:px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 h-72 blob-english opacity-15" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10 reveal-up">
          <div className="inline-flex items-center gap-2 bg-english/10 border border-english/30 rounded-full px-4 py-2 mb-4">
            <span className="text-english">📚</span>
            <span className="text-english text-xs font-bold uppercase tracking-widest">Vocabulary · مفردات</span>
          </div>
          <h2 className="text-section-lg font-extrabold text-gradient-english mb-3">
            Word Explorer
          </h2>
          <p className="text-muted-foreground text-base">
            Learn new words with pictures! · تعلم كلمات جديدة بالصور 🖼️
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex items-center justify-center gap-3 mb-8 flex-wrap reveal-up">
          {vocabSets?.map((set, index) =>
          <button
            key={set?.category}
            onClick={() => setActiveSet(index)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-200 ${
            activeSet === index ?
            `${set?.bg} ${set?.color} border ${set?.border} scale-105` :
            'glass-card border border-border/30 text-muted-foreground hover:text-foreground'}`
            }>
            
              <span>{set?.emoji}</span>
              <span>{set?.category}</span>
            </button>
          )}
        </div>

        {/* Word cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {currentSet?.words?.map((word, index) =>
          <div
            key={word?.word}
            className={`reveal-scale stagger-${index + 1} glass-card rounded-3xl border ${currentSet?.border} overflow-hidden interactive-card`}>
            
              {/* Image */}
              <div className="relative h-36 sm:h-44 overflow-hidden">
                <AppImage
                src={word?.image}
                alt={word?.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 33vw" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-card/70 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 text-3xl">{word?.emoji}</div>
              </div>

              {/* Content */}
              <div className="p-5 text-center">
                <h3 className={`text-2xl sm:text-3xl font-extrabold ${currentSet?.color} mb-1`}>
                  {word?.word}
                </h3>
                <p className="text-muted-foreground text-base font-bold" dir="rtl">
                  {word?.arabic}
                </p>
                <div className={`mt-3 inline-flex items-center gap-1 ${currentSet?.bg} border ${currentSet?.border} rounded-full px-3 py-1`}>
                  <span className="text-sm">{word?.emoji}</span>
                  <span className={`text-xs font-bold ${currentSet?.color}`}>{word?.word}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}