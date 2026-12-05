import React, { useState } from 'react';
import {
  ShieldCheck,
  BookOpen,
  Sparkles,
  HeartHandshake,
  Layers,
  ChevronDown,
  Mail,
  Globe,
} from 'lucide-react';
import { PARENT_FAQS, LEARNING_WORLDS } from '../data/clidemyData';

export default function ParentsSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="parents" className="py-16 sm:py-24 bg-[#F7F5FF] border-t-2 border-[#E5DCFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#D2C2FF] text-[#4C2FA0] text-sm font-extrabold mb-3">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            For Parents &amp; Educators
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E3A34]">
            Learning That Makes Parents Smile Too!
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A665F] font-semibold leading-relaxed">
            Clidemy (The Climate Academy) turns complex climate and nature concepts into gentle,
            hopeful, age-appropriate stories that spark lifelong curiosity without fear or jargon.
          </p>
        </div>

        {/* 4 Core Pillars */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <div className="bg-white rounded-3xl border-2 border-[#E5DCFF] p-6 shadow-card">
            <div className="w-11 h-11 rounded-2xl bg-[#E9F9EE] text-[#1E6F4E] flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1E3A34] mb-2">
              What Children Learn
            </h3>
            <p className="text-sm font-semibold text-[#4A665F] leading-relaxed">
              Nature cycles, helpful microbes, clean solar power, electric mobility, recycling
              basics, and everyday habits to care for living ecosystems.
            </p>
          </div>

          <div className="bg-white rounded-3xl border-2 border-[#E5DCFF] p-6 shadow-card">
            <div className="w-11 h-11 rounded-2xl bg-[#FFF9DE] text-[#A85000] flex items-center justify-center mb-4">
              <Layers className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1E3A34] mb-2">
              Age Suitability
            </h3>
            <p className="text-sm font-semibold text-[#4A665F] leading-relaxed">
              Designed for two stages: <strong>Ages 3–5</strong> (storytelling, narration, simple
              tap activities) and <strong>Ages 6–8</strong> (short quizzes, matching &amp; science
              clues).
            </p>
          </div>

          <div className="bg-white rounded-3xl border-2 border-[#E5DCFF] p-6 shadow-card">
            <div className="w-11 h-11 rounded-2xl bg-[#E6F6FF] text-[#0E5A8A] flex items-center justify-center mb-4">
              <HeartHandshake className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1E3A34] mb-2">
              Educational Approach
            </h3>
            <p className="text-sm font-semibold text-[#4A665F] leading-relaxed">
              Story-first, character-led discovery with Riya, Reema, and Dr. Root—building wonder
              and positive agency rather than climate anxiety.
            </p>
          </div>

          <div className="bg-white rounded-3xl border-2 border-[#E5DCFF] p-6 shadow-card">
            <div className="w-11 h-11 rounded-2xl bg-[#FFF0EC] text-[#B93822] flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1E3A34] mb-2">
              Learning Outcomes
            </h3>
            <p className="text-sm font-semibold text-[#4A665F] leading-relaxed">
              Early science vocabulary, observation skills, cause-and-effect thinking, and gentle
              daily care for plants, energy, water, and waste.
            </p>
          </div>
        </div>

        {/* Programmes + FAQs Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Available Programmes & Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[2rem] border-2 border-[#D2C2FF] p-6 shadow-card">
              <h3 className="font-display text-2xl font-bold text-[#1E3A34] mb-4">
                Available Programmes &amp; Worlds
              </h3>
              <ul className="space-y-3">
                {LEARNING_WORLDS.map((w) => (
                  <li
                    key={w.id}
                    className="flex items-start justify-between gap-3 p-3 rounded-2xl bg-[#FAF9FF] border border-[#ECE7FF]"
                  >
                    <div>
                      <p className="font-display font-bold text-[#1E3A34] text-base">{w.title}</p>
                      <p className="text-xs font-semibold text-[#4A665F]">{w.subtitle}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 ${w.badgeBg}`}>
                      {w.id === 'ocean-adventure' ? 'Preview' : 'Active'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#1E3A34] text-white rounded-[2rem] p-6 shadow-card">
              <h3 className="font-display text-2xl font-bold mb-2">Questions or School Inquiries?</h3>
              <p className="text-sm text-[#D6F5E0] font-semibold mb-4 leading-relaxed">
                Reach out to the Clidemy team directly for parent questions, school outreach, or
                educational collaborations.
              </p>
              <div className="space-y-2.5 text-sm font-bold">
                <a
                  href="mailto:ask@clidemy.com"
                  className="flex items-center gap-2.5 text-[#FFE47A] hover:underline"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>ask@clidemy.com</span>
                </a>
                <a
                  href="https://clidemy.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#AEE2FF] hover:underline"
                >
                  <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>clidemy.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-7 bg-white rounded-[2rem] border-2 border-[#D2C2FF] p-6 sm:p-8 shadow-card">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A34] mb-5">
              Frequently Asked Questions
            </h3>
            <div className="space-y-3">
              {PARENT_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl border-2 border-[#ECE7FF] overflow-hidden bg-[#FCFBFF]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-base sm:text-lg text-[#1E3A34] hover:bg-[#F3EEFF]/60 transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#4C2FA0] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm sm:text-base font-semibold text-[#4A665F] leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
