'use client';

import React, { useState, useEffect, useRef } from 'react';

const stories = [
  {
    id: 1,
    title: 'الأرنب والسلحفاة',
    titleEn: 'The Rabbit and the Tortoise',
    emoji: '🐇',
    emoji2: '🐢',
    preview: 'كان يا ما كان في قديم الزمان، أرنب سريع وسلحفاة بطيئة...',
    previewEn: 'Once upon a time, there was a fast rabbit and a slow tortoise...',
    moral: 'الصبر مفتاح الفرج',
    moralEn: 'Patience is the key to success',
    color: 'text-arabic',
    bg: 'bg-arabic/10',
    border: 'border-arabic/30',
    glow: 'glow-arabic',
    pages: 3,
  },
  {
    id: 2,
    title: 'الذئب والحملان الثلاثة',
    titleEn: 'The Wolf and Three Lambs',
    emoji: '🐺',
    emoji2: '🐑',
    preview: 'في غابة خضراء جميلة، كانت تعيش ثلاثة حملان صغيرة...',
    previewEn: 'In a beautiful green forest, three little lambs lived together...',
    moral: 'العمل الجاد يحمي من الأخطار',
    moralEn: 'Hard work keeps dangers away',
    color: 'text-science',
    bg: 'bg-science/10',
    border: 'border-science/30',
    glow: 'glow-science',
    pages: 4,
  },
  {
    id: 3,
    title: 'النجمة الصغيرة',
    titleEn: 'The Little Star',
    emoji: '⭐',
    emoji2: '🌙',
    preview: 'في السماء البعيدة، كانت هناك نجمة صغيرة تحلم بأن تضيء العالم...',
    previewEn: 'Far away in the sky, there was a little star dreaming to light the world...',
    moral: 'كل شخص له دور مهم في الحياة',
    moralEn: 'Everyone has an important role in life',
    color: 'text-math',
    bg: 'bg-math/10',
    border: 'border-math/30',
    glow: 'glow-math',
    pages: 5,
  },
];

export default function QisasSection() {
  const [activeStory, setActiveStory] = useState<number | null>(null);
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
    <section id="qisas" ref={sectionRef} className="relative py-12 sm:py-16 px-4 sm:px-6 pb-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 blob-primary opacity-15" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10 reveal-up">
          <div className="inline-flex items-center gap-2 bg-arabic/10 border border-arabic/30 rounded-full px-4 py-2 mb-4">
            <span className="text-arabic">📖</span>
            <span className="text-arabic text-xs font-bold uppercase tracking-widest">القصص</span>
          </div>
          <h2 className="text-section-lg font-extrabold text-gradient-arabic mb-3">
            القصص الممتعة
          </h2>
          <p className="text-muted-foreground text-base">
            Fun stories to read and enjoy! · قصص ممتعة للقراءة والاستمتاع 📚
          </p>
        </div>

        {/* Story cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {stories?.map((story, index) => (
            <div
              key={story?.id}
              className={`reveal-scale stagger-${index + 1} glass-card rounded-3xl border ${story?.border} overflow-hidden interactive-card hover:${story?.glow}`}
            >
              {/* Story header */}
              <div className={`${story?.bg} p-6 flex items-center gap-4 border-b ${story?.border}`}>
                <div className="flex gap-2 text-4xl">
                  <span className="float-slow">{story?.emoji}</span>
                  <span className="float-medium" style={{ animationDelay: '0.5s' }}>{story?.emoji2}</span>
                </div>
                <div className="flex-1 text-right" dir="rtl">
                  <h3 className={`text-lg sm:text-xl font-extrabold ${story?.color} leading-tight`}>
                    {story?.title}
                  </h3>
                  <p className="text-muted-foreground text-xs mt-1">{story?.titleEn}</p>
                </div>
              </div>

              {/* Story content */}
              <div className="p-6">
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 text-right" dir="rtl">
                  {story?.preview}
                </p>
                <p className="text-muted-foreground/60 text-xs leading-relaxed mb-4 italic">
                  {story?.previewEn}
                </p>

                {/* Moral */}
                <div className={`${story?.bg} border ${story?.border} rounded-2xl p-3 mb-4`}>
                  <div className="flex items-center gap-2">
                    <span className="text-accent">✦</span>
                    <span className={`text-xs font-extrabold ${story?.color}`} dir="rtl">
                      الحكمة: {story?.moral}
                    </span>
                  </div>
                </div>

                {/* Meta */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{story?.pages} pages · صفحات</span>
                  <button
                    onClick={() => setActiveStory(activeStory === story?.id ? null : story?.id)}
                    className={`flex items-center gap-2 ${story?.bg} border ${story?.border} ${story?.color} text-xs font-bold px-4 py-2 rounded-full hover:scale-105 transition-all`}
                  >
                    {activeStory === story?.id ? 'إغلاق ✕' : 'اقرأ الآن 📖'}
                  </button>
                </div>

                {/* Expanded content */}
                {activeStory === story?.id && (
                  <div className="mt-4 animate-[bounceIn_0.4s_ease-out]">
                    <div className={`${story?.bg} border ${story?.border} rounded-2xl p-4`}>
                      <p className={`text-sm font-bold ${story?.color} text-center mb-2`}>🌟 Coming Soon! · قريباً 🌟</p>
                      <p className="text-muted-foreground text-xs text-center">
                        Full interactive story with audio will be available soon!
                        القصة الكاملة مع الصوت ستكون متاحة قريباً!
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}