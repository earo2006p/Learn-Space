'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date()?.getFullYear()?.toString());
  }, []);

  return (
    <footer className="border-t-2 border-purple-500/20 py-12 px-6" style={{ background: 'rgba(10,5,32,0.8)' }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo + brand */}
        <div className="flex items-center gap-2">
          <AppLogo size={28} onClick={() => {}} />
          <span className="font-extrabold text-base text-white">
            Learn<span className="text-gradient-rainbow">Space</span>
          </span>
          <span className="text-lg float-medium">🚀</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6 text-sm font-bold">
          <Link href="/" className="text-purple-300 hover:text-white transition-colors">🏠 Home</Link>
          <Link href="/arabic" className="text-pink-400 hover:text-pink-300 transition-colors">🌙 Arabic</Link>
          <Link href="/math" className="text-yellow-400 hover:text-yellow-300 transition-colors">🔢 Math</Link>
          <Link href="/english" className="text-cyan-400 hover:text-cyan-300 transition-colors">🔤 English</Link>
        </div>

        {/* Copyright */}
        <p className="text-sm text-purple-400 font-medium">
          {year && <span>© {year} </span>}LearnSpace ✨
        </p>
      </div>
    </footer>
  );
}