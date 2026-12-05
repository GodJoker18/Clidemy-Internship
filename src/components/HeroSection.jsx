import React from 'react';
import { motion } from 'framer-motion';
import { Compass, ShieldCheck, Sparkles, Sun, Leaf } from 'lucide-react';
import { FloatingButterfly, FloatingCloud, FloatingLeaf } from './Decorations';
import { AGE_STAGES } from '../data/clidemyData';

export default function HeroSection({ ageStage, onChangeAgeStage }) {
  const activeStage = AGE_STAGES.find((s) => s.id === ageStage) || AGE_STAGES[0];

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-6 pb-16 sm:pt-10 sm:pb-24 bg-gradient-to-b from-[#E6F6FF] via-[#F4FBFF] to-[#FFFDF7]"
    >
      {/* Gentle floating pastel background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <FloatingCloud className="w-32 sm:w-44 absolute top-6 left-[4%] opacity-80 animate-float-slow" />
        <FloatingCloud className="w-28 sm:w-40 absolute top-14 right-[8%] opacity-75 animate-float" />
        <FloatingButterfly
          className="w-11 h-11 absolute top-28 left-[45%] hidden lg:block animate-float"
          color="#FF7E67"
        />
        <FloatingLeaf
          className="w-10 h-10 absolute bottom-20 left-[6%] animate-float-slow"
          color="#38B86D"
        />
        <FloatingButterfly
          className="w-10 h-10 absolute bottom-24 right-[6%] animate-float"
          color="#9676F6"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Copy, Stage Selector & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border-2 border-[#FFE47A] shadow-sm mb-5">
              <Sun className="w-4 h-4 text-[#FF9A3C]" aria-hidden="true" />
              <span className="text-sm font-extrabold text-[#1E3A34]">
                Climate &amp; Nature Adventures for Ages 3–8
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#1E3A34] leading-[1.12] mb-5">
              Big Adventures for{' '}
              <span className="relative inline-block text-[#2D9D5D]">
                Little Planet Heroes!
                <svg
                  viewBox="0 0 280 14"
                  className="w-full h-3.5 -mt-1 text-[#FFC93C]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10C70 3 210 3 276 10"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#3E5B54] font-semibold leading-relaxed max-w-xl mx-auto lg:mx-0 mb-7">
              Join Riya on a magical journey to discover nature, explore science and learn how to
              make our planet a happier place.
            </p>

            {/* Primary Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <a
                href="#meet-riya"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-[#38B86D] to-[#279E59] text-white font-display font-semibold text-lg shadow-pill hover:scale-[1.03] active:scale-95 transition-transform"
              >
                <Compass className="w-5 h-5" aria-hidden="true" />
                <span>Explore with Riya</span>
              </a>

              <a
                href="#parents"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white text-[#4C2FA0] border-2 border-[#D2C2FF] font-display font-semibold text-lg shadow-sm hover:bg-[#F3EEFF] hover:scale-[1.02] transition-all"
              >
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                <span>For Parents</span>
              </a>
            </div>

            {/* Interactive Age-Stage Card */}
            <div className="bg-white/90 backdrop-blur-sm border-2 border-[#E2F3EA] rounded-3xl p-4 sm:p-5 shadow-card max-w-xl mx-auto lg:mx-0 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF9A3C]" aria-hidden="true" />
                  Choose Your Explorer Mode
                </span>
                <div className="flex gap-2">
                  {AGE_STAGES.map((stage) => (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => onChangeAgeStage(stage.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border transition-all ${
                        ageStage === stage.id
                          ? 'bg-[#1E3A34] text-white border-[#1E3A34] shadow-sm'
                          : 'bg-[#FFFDF7] text-[#1E3A34] border-[#DCECE4] hover:bg-[#E9F9EE]'
                      }`}
                    >
                      {stage.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className={`rounded-2xl border px-3.5 py-2.5 ${activeStage.color}`}>
                <p className="text-sm font-bold">
                  <span className="font-extrabold">{activeStage.badge}:</span> {activeStage.subtitle}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Large Illustrated Earth & Riya Hero Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-[580px]">
              {/* Soft pastel halo behind illustration */}
              <div
                className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-[#9CE5B4]/45 via-[#FFE47A]/40 to-[#AEE2FF]/50 blur-xl"
                aria-hidden="true"
              />

              {/* Main Illustrated Frame */}
              <div className="relative rounded-[2.5rem] overflow-hidden border-4 border-white shadow-storybook bg-[#E6F6FF]">
                <img
                  src="/images/hero-earth-riya.jpg"
                  alt="Riya smiling beside a lush illustrated green Earth filled with trees, flowers, butterflies, and friendly animals"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>

              {/* Floating Storybook Callout Pills */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-2.5 bg-white/95 border-2 border-[#9CE5B4] rounded-2xl px-4 py-2.5 shadow-card absolute -bottom-4 -left-4"
              >
                <span className="w-9 h-9 rounded-xl bg-[#E9F9EE] text-[#1E6F4E] flex items-center justify-center">
                  <Leaf className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-[#1E6F4E] uppercase">4 Learning Worlds</p>
                  <p className="text-sm font-bold text-[#1E3A34]">Forest, Solar, EV &amp; Ocean</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-2 bg-[#FFF9DE] border-2 border-[#FFE47A] rounded-2xl px-3.5 py-2 shadow-card absolute -top-4 -right-2"
              >
                <span className="text-lg" aria-hidden="true">🌍</span>
                <span className="text-xs sm:text-sm font-extrabold text-[#1E3A34]">
                  Play, Watch &amp; Earn Badges!
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Organic curved wave divider */}
      <div className="mt-10 sm:mt-14 -mb-16 sm:-mb-24" aria-hidden="true">
        <svg viewBox="0 0 1440 90" fill="none" className="w-full h-auto block">
          <path
            d="M0 40C240 95 480 0 720 40C960 80 1200 10 1440 45V90H0V40Z"
            fill="#FFFDF7"
          />
        </svg>
      </div>
    </section>
  );
}
