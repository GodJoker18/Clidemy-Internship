import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Home,
  Compass,
  PlayCircle,
  Gamepad2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ClidemyLogo } from './Decorations';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home', icon: Home },
  { id: 'worlds', label: 'Explore', href: '#worlds', icon: Compass },
  { id: 'videos', label: 'Watch & Learn', href: '#videos', icon: PlayCircle },
  { id: 'play', label: 'Play Games', href: '#play', icon: Gamepad2 },
  { id: 'parents', label: 'For Parents', href: '#parents', icon: ShieldCheck, isParent: true },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observers = [];

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-35% 0px -50% 0px',
      threshold: 0.01,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto bg-white/95 backdrop-blur-md border-2 border-[#DCECE4] rounded-3xl px-4 sm:px-6 py-2.5 shadow-storybook flex items-center justify-between gap-3"
      >
        <ClidemyLogo />

        {/* Desktop Essential Navigation (5 clear items with icons) */}
        <ul className="hidden lg:flex items-center gap-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[48px] px-4 py-2.5 rounded-full text-[16px] font-extrabold transition-all duration-200 inline-flex items-center gap-2 ${
                    item.isParent
                      ? isActive
                        ? 'bg-[#4C2FA0] text-white shadow-sm'
                        : 'bg-[#F3EEFF] text-[#4C2FA0] hover:bg-[#E5DCFF] border-2 border-[#D2C2FF]'
                      : isActive
                      ? 'bg-[#1E6F4E] text-white shadow-sm'
                      : 'text-[#1E3A34] hover:bg-[#E9F9EE] hover:text-[#1E6F4E]'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Primary Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#worlds"
            className="min-h-[50px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C43E27] hover:bg-[#A9321E] text-white font-display font-semibold text-lg shadow-pill-orange hover:scale-[1.03] active:scale-95 transition-all"
          >
            <Sparkles className="w-5 h-5" aria-hidden="true" />
            <span>Start Exploring</span>
          </a>
        </div>

        {/* Large Mobile Menu Toggle (>= 48x48) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden min-w-[48px] min-h-[48px] px-3 rounded-2xl bg-[#E9F9EE] text-[#1E6F4E] inline-flex items-center justify-center gap-2 font-extrabold text-base hover:bg-[#D6F5E0] transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          <span className="sr-only sm:not-sr-only">Menu</span>
        </button>
      </nav>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 bg-white border-2 border-[#DCECE4] rounded-3xl p-4 sm:p-5 shadow-storybook space-y-3">
          <ul className="space-y-2.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={`min-h-[52px] px-5 py-3 rounded-2xl font-extrabold text-lg flex items-center gap-3 transition-colors ${
                      item.isParent
                        ? isActive
                          ? 'bg-[#4C2FA0] text-white'
                          : 'bg-[#F3EEFF] text-[#4C2FA0]'
                        : isActive
                        ? 'bg-[#1E6F4E] text-white'
                        : 'bg-[#F7FCF9] text-[#1E3A34] hover:bg-[#E9F9EE]'
                    }`}
                  >
                    <Icon className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#worlds"
            onClick={() => setMobileOpen(false)}
            className="w-full min-h-[54px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C43E27] hover:bg-[#A9321E] text-white font-display font-semibold text-xl shadow-pill-orange"
          >
            <Sparkles className="w-5 h-5" aria-hidden="true" />
            <span>Start Exploring</span>
          </a>
        </div>
      )}
    </header>
  );
}
