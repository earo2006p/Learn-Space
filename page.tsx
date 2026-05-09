import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ArabicHero from '@/app/arabic/components/ArabicHero';
import HurufSection from '@/app/arabic/components/HurufSection';
import KalimatSection from '@/app/arabic/components/KalimatSection';
import QisasSection from '@/app/arabic/components/QisasSection';

export default function ArabicPage() {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <Header />
      <main>
        <ArabicHero />
        <HurufSection />
        <KalimatSection />
        <QisasSection />
      </main>
      <Footer />
    </div>
  );
}