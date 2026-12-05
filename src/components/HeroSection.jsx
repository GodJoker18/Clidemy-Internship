import React from 'react';
import { motion } from 'framer-motion';
import { Compass, PlayCircle, Sun } from 'lucide-react';
import { FloatingCloud } from './Decorations';

export default function HeroSection({ ageStage, onChangeAgeStage }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 bg-gradient-to-b from-[#E6F6FF] via-[#F4FBFF] to-[#FFFDF7]"
    >
      {/* Calm floating sky clouds only (no visual clutter) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <FloatingCloud className="w-32 sm:w-44 absolute top-6 left-[4%] opacity-75 animate-float-slow" />
        <FloatingCloud className="w-28 sm:w-40 absolute top-10 right-[6%] opacity-70 animate-float" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Simple Headline, Short Line, Two Clear Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[#FFE47A] shadow-sm text-base font-extrabold text-[#1E3A34] mb-5">
              <Sun className="w-5 h-5 text-[#FF9A3C]" aria-hidden="true" />
              <span>Clidemy • Ages 3–8</span>
            </span>

            <h1 className="font-display text-[40px] sm:text-[48px] lg:text-[54px] font-bold text-[#1E3A34] leading-[1.12] mb-5">
              Let&apos;s Explore Our{' '}
              <span className="text-[#2D9D5D]">Amazing Planet!</span>
            </h1>

            <p className="text-[19px] sm:text-[21px] text-[#3E5B54] font-bold leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              Learn about nature, animals and science with Riya!
            </p>

            {/* Primary & Secondary Big Buttons (>= 56px height) */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <a
                href="#worlds"
                className="w-full sm:w-auto min-h-[58px] inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#38B86D] hover:bg-[#2DA45E] text-white font-display font-semibold text-[19px] sm:text-[20px] shadow-pill hover:scale-[1.03] active:scale-95 transition-all"
              >
                <Compass className="w-6 h-6" aria-hidden="true" />
                <span>Start My Adventure</span>
              </a>

              <a
                href="#videos"
                className="w-full sm:w-auto min-h-[58px] inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white hover:bg-[#FFF9DE] text-[#1E3A34] border-2 border-[#FFE47A] font-display font-semibold text-[19px] sm:text-[20px] shadow-sm hover:scale-[1.02] active:scale-95 transition-all"
              >
                <PlayCircle className="w-6 h-6 text-[#FF7E67]" aria-hidden="true" />
                <span>Watch Stories</span>
              </a>
            </div>

            {/* Simple Age Group Switcher (48px+ targets) */}
            <div
              className="inline-flex flex-wrap items-center justify-center gap-2 bg-white/95 border-2 border-[#DCECE4] rounded-3xl p-2 shadow-sm"
              role="group"
              aria-label="Choose your age group"
            >
              <button
                type="button"
                onClick={() => onChangeAgeStage('early')}
                className={`min-h-[48px] px-5 py-2 rounded-2xl text-[16px] font-extrabold transition-all ${
                  ageStage === 'early'
                    ? 'bg-[#FFC93C] text-[#1E3A34] shadow-sm'
                    : 'text-[#4A665F] hover:bg-[#FFF9DE]'
                }`}
              >
                🐣 Ages 3–5
              </button>
              <button
                type="button"
                onClick={() => onChangeAgeStage('primary')}
                className={`min-h-[48px] px-5 py-2 rounded-2xl text-[16px] font-extrabold transition-all ${
                  ageStage === 'primary'
                    ? 'bg-[#38B86D] text-white shadow-sm'
                    : 'text-[#4A665F] hover:bg-[#E9F9EE]'
                }`}
              >
                🦉 Ages 6–8
              </button>
            </div>
          </motion.div>

          {/* Right Column: Large Friendly Riya & Animated Earth Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[600px]">
              {/* Gentle breathing Earth glow */}
              <motion.div
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-[2.5rem] overflow-hidden border-4 border-white shadow-storybook bg-[#E6F6FF]"
              >
                <img
                  src="/images/hero-earth-riya.webp"
                  alt="Riya smiling beside a colourful animated green Earth filled with trees, flowers, butterflies, and friendly animals"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Soft curved wave divider */}
      <div className="mt-10 sm:mt-14 -mb-16 sm:-mb-24" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full h-auto block">
          <path
            d="M0 36C240 84 480 0 720 36C960 72 1200 10 1440 40V80H0V36Z"
            fill="#FFFDF7"
          />
        </svg>
      </div>
    </section>
  );
}
