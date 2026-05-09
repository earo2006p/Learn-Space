'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'عربي', labelEn: 'Arabic', href: '/arabic', activeGrad: 'from-pink-500 to-rose-500', activeShadow: 'shadow-pink-500/40', emoji: '🌙' },
  { label: 'Math', labelEn: 'Math', href: '/math', activeGrad: 'from-yellow-400 to-orange-500', activeShadow: 'shadow-yellow-500/40', emoji: '🔢' },
  { label: 'English', labelEn: 'English', href: '/english', activeGrad: 'from-cyan-400 to-sky-500', activeShadow: 'shadow-cyan-500/40', emoji: '🔤' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      const handleScroll = () => setMenuOpen(false);
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0520]/90 backdrop-blur-xl border-b border-purple-500/30 shadow-xl shadow-purple-900/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
          <AppLogo
            size={36}
            className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
            onClick={() => {}}
          />
          <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white">
            Learn<span className="text-gradient-rainbow">Space</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2 bg-purple-900/40 backdrop-blur-md border-2 border-purple-500/30 rounded-full px-3 py-2">
          <Link
            href="/"
            className={`px-4 py-1.5 rounded-full text-sm font-extrabold transition-all duration-200 ${
              pathname === '/' ?'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-500/40' :'text-purple-300 hover:text-white hover:bg-purple-800/50'
            }`}
          >
            🚀 Home
          </Link>
          {navLinks?.map((link) => (
            <Link
              key={link?.href}
              href={link?.href}
              className={`px-4 py-1.5 rounded-full text-sm font-extrabold transition-all duration-200 ${
                pathname === link?.href
                  ? `bg-gradient-to-r ${link?.activeGrad} text-white shadow-lg ${link?.activeShadow}`
                  : 'text-purple-300 hover:text-white hover:bg-purple-800/50'
              }`}
            >
              {link?.emoji} {link?.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-5 py-2.5 rounded-full text-sm font-extrabold transition-all duration-200 hover:scale-110 shadow-lg shadow-purple-500/40 border border-purple-400/30"
          >
            <span>Start Learning</span>
            <span className="sparkle">✨</span>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-xl bg-purple-900/60 border-2 border-purple-500/40"
          aria-label="Toggle menu"
        >
          <span className={`hamburger-line block h-0.5 w-5 bg-white ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`hamburger-line block h-0.5 w-5 bg-white ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`hamburger-line block h-0.5 w-5 bg-white ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-40 bg-[#0A0520]/97 backdrop-blur-xl border-t-2 border-purple-500/30">
          <div className="flex flex-col p-6 gap-3">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 px-5 py-4 rounded-2xl text-base font-extrabold transition-all ${
                pathname === '/' ?'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg' :'bg-purple-900/50 text-white border border-purple-500/30'
              }`}
            >
              🚀 Home
            </Link>
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 px-5 py-4 rounded-2xl text-base font-extrabold transition-all ${
                  pathname === link?.href
                    ? `bg-gradient-to-r ${link?.activeGrad} text-white shadow-lg`
                    : 'bg-purple-900/50 text-white border border-purple-500/30'
                }`}
              >
                <span className="text-2xl">{link?.emoji}</span>
                <span>{link?.label}</span>
                <span className="text-sm font-normal text-purple-300 ml-1">({link?.labelEn})</span>
              </Link>
            ))}
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 py-4 rounded-2xl text-base font-extrabold mt-2 shadow-lg"
            >
              Start Learning ✨
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}