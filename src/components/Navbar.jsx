import React, { useState } from 'react';
import { Menu, X, Sparkles, Compass } from 'lucide-react';
import { ClidemyLogo } from './Decorations';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Worlds', href: '#worlds' },
  { label: 'Watch & Learn', href: '#videos' },
  { label: 'Meet Riya', href: '#meet-riya' },
  { label: 'For Parents', href: '#parents', isParent: true },
];

export default function Navbar({ ageStage, onChangeAgeStage }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto bg-white/90 backdrop-blur-md border-2 border-[#E2F3EA] rounded-3xl px-4 sm:px-6 py-3 shadow-storybook flex items-center justify-between gap-4"
      >
        <ClidemyLogo />

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-1.5">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`px-3.5 py-2 rounded-full text-[15px] font-bold transition-all duration-200 inline-flex items-center gap-1.5 ${
                  link.isParent
                    ? 'bg-[#F3EEFF] text-[#4C2FA0] hover:bg-[#E5DCFF] border border-[#D2C2FF]'
                    : 'text-[#1E3A34] hover:bg-[#E9F9EE] hover:text-[#1E6F4E]'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls: Age Pill (md+) & Start Exploring CTA */}
        <div className="hidden md:flex items-center gap-3">
          <div
            className="inline-flex items-center bg-[#FFF9DE] border border-[#FFE47A] rounded-full p-1"
            role="group"
            aria-label="Select child age stage"
          >
            <button
              type="button"
              onClick={() => onChangeAgeStage('early')}
              className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all ${
                ageStage === 'early'
                  ? 'bg-[#FFC93C] text-[#1E3A34] shadow-sm'
                  : 'text-[#4A665F] hover:text-[#1E3A34]'
              }`}
            >
              3–5 yrs
            </button>
            <button
              type="button"
              onClick={() => onChangeAgeStage('primary')}
              className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all ${
                ageStage === 'primary'
                  ? 'bg-[#38B86D] text-white shadow-sm'
                  : 'text-[#4A665F] hover:text-[#1E3A34]'
              }`}
            >
              6–8 yrs
            </button>
          </div>

          <a
            href="#worlds"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#38B86D] to-[#2DA45E] text-white font-display font-semibold text-base shadow-pill hover:scale-105 active:scale-95 transition-transform"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Start Exploring</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="lg:hidden w-11 h-11 rounded-2xl bg-[#E9F9EE] text-[#1E6F4E] flex items-center justify-center hover:bg-[#D6F5E0] transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 bg-white border-2 border-[#E2F3EA] rounded-3xl p-5 shadow-storybook space-y-4">
          <div className="flex items-center justify-between bg-[#FFF9DE] border border-[#FFE47A] rounded-2xl p-2">
            <span className="text-xs font-extrabold text-[#1E3A34] pl-2">Learning Stage:</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => onChangeAgeStage('early')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold ${
                  ageStage === 'early' ? 'bg-[#FFC93C] text-[#1E3A34]' : 'text-[#4A665F]'
                }`}
              >
                Ages 3–5
              </button>
              <button
                type="button"
                onClick={() => onChangeAgeStage('primary')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold ${
                  ageStage === 'primary' ? 'bg-[#38B86D] text-white' : 'text-[#4A665F]'
                }`}
              >
                Ages 6–8
              </button>
            </div>
          </div>

          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-2xl font-bold text-base ${
                    link.isParent
                      ? 'bg-[#F3EEFF] text-[#4C2FA0]'
                      : 'bg-[#F7FCF9] text-[#1E3A34] hover:bg-[#E9F9EE]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#worlds"
            onClick={() => setMobileOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#38B86D] to-[#2DA45E] text-white font-display font-semibold text-lg shadow-pill"
          >
            <Sparkles className="w-5 h-5" aria-hidden="true" />
            <span>Start Exploring</span>
          </a>
        </div>
      )}
    </header>
  );
}
