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
import { getSafeExternalHttpsUrl } from '../utils/security';

export default function ParentsSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="parents" className="py-16 sm:py-24 bg-[#F7F5FF] border-t-2 border-[#E5DCFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#D2C2FF] text-[#4C2FA0] text-[15px] font-extrabold mb-3">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            <span>For Parents &amp; Educators</span>
          </span>
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold text-[#1E3A34]">
            Learning That Makes Parents Smile Too!
          </h2>
          <p className="mt-3 text-[18px] sm:text-[20px] text-[#3E5B54] font-semibold leading-relaxed">
            Clidemy (The Climate Academy) turns climate science and nature care into gentle,
            hopeful stories for children aged 3–8.
          </p>
        </div>

        {/* 4 Structured Parent Pillars */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white rounded-3xl border-2 border-[#E5DCFF] p-6 shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-[#E9F9EE] text-[#1E6F4E] flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#1E3A34] mb-2">
              What Children Learn
            </h3>
            <p className="text-[18px] font-semibold text-[#3E5B54] leading-relaxed">
              Nature cycles, helpful microbes, solar power, clean rides, recycling, and everyday care.
            </p>
          </div>

          <div className="bg-white rounded-3xl border-2 border-[#E5DCFF] p-6 shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF9DE] text-[#8A4600] flex items-center justify-center mb-4">
              <Layers className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#1E3A34] mb-2">
              Age Suitability
            </h3>
            <p className="text-[18px] font-semibold text-[#3E5B54] leading-relaxed">
              <strong>Ages 3–5</strong> get audio &amp; simple taps. <strong>Ages 6–8</strong> get
              quizzes, puzzles &amp; sorting.
            </p>
          </div>

          <div className="bg-white rounded-3xl border-2 border-[#E5DCFF] p-6 shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-[#E6F6FF] text-[#0E5A8A] flex items-center justify-center mb-4">
              <HeartHandshake className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#1E3A34] mb-2">
              Learning Approach
            </h3>
            <p className="text-[18px] font-semibold text-[#3E5B54] leading-relaxed">
              Story-first discovery with Riya, Reema &amp; Dr. Root—sparking wonder without fear.
            </p>
          </div>

          <div className="bg-white rounded-3xl border-2 border-[#E5DCFF] p-6 shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF0EC] text-[#B93822] flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#1E3A34] mb-2">
              Learning Outcomes
            </h3>
            <p className="text-[18px] font-semibold text-[#3E5B54] leading-relaxed">
              Early science vocabulary, observation skills, and positive daily habits at home.
            </p>
          </div>
        </div>

        {/* Programmes + FAQs Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[2rem] border-2 border-[#D2C2FF] p-6 shadow-card">
              <h3 className="font-display text-[24px] sm:text-[26px] font-bold text-[#1E3A34] mb-4">
                Educational Programmes
              </h3>
              <ul className="space-y-3">
                {LEARNING_WORLDS.map((w) => (
                  <li
                    key={w.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FAF9FF] border border-[#ECE7FF]"
                  >
                    <div>
                      <h4 className="font-display font-bold text-[#1E3A34] text-[19px]">{w.title}</h4>
                      <p className="text-[15px] font-semibold text-[#4A665F]">{w.subtitle}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[14px] font-extrabold shrink-0 ${w.badgeBg}`}>
                      {w.id === 'ocean-adventure' ? 'Preview' : 'Active'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#1E3A34] text-white rounded-[2rem] p-6 shadow-card">
              <h3 className="font-display text-[24px] sm:text-[26px] font-bold mb-2">
                Contact Clidemy
              </h3>
              <p className="text-[17px] text-[#D6F5E0] font-semibold mb-4 leading-relaxed">
                Have questions for our team or want to bring Clidemy to your school?
              </p>
              <div className="space-y-3 text-[18px] font-bold">
                <a
                  href="mailto:ask@clidemy.com"
                  className="min-h-[48px] flex items-center gap-3 text-[#FFE47A] hover:underline"
                >
                  <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>ask@clidemy.com</span>
                </a>
                <a
                  href={getSafeExternalHttpsUrl('https://clidemy.com/')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] flex items-center gap-3 text-[#AEE2FF] hover:underline"
                >
                  <Globe className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>clidemy.com</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[2rem] border-2 border-[#D2C2FF] p-6 sm:p-8 shadow-card">
            <h3 className="font-display text-[24px] sm:text-[28px] font-bold text-[#1E3A34] mb-5">
              Frequently Asked Questions
            </h3>
            <div className="space-y-3.5">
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
                      className="w-full min-h-[56px] px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-[19px] sm:text-[21px] text-[#1E3A34] hover:bg-[#F3EEFF]/60 transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-6 h-6 shrink-0 text-[#4C2FA0] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-[18px] font-semibold text-[#3E5B54] leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Children's Privacy Promise */}
        <div
          id="privacy"
          className="scroll-mt-28 mt-8 bg-white rounded-[2rem] border-2 border-[#9CE5B4] p-6 sm:p-8 shadow-card"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-4xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E9F9EE] text-[#1E6F4E] text-[14px] font-extrabold">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Children&apos;s Privacy Promise</span>
              </span>
              <h3 className="font-display text-[24px] sm:text-[26px] font-bold text-[#1E3A34]">
                Privacy-First Exploration for Ages 3–8
              </h3>
              <p className="text-[18px] font-semibold text-[#3E5B54] leading-relaxed">
                This Clidemy site does <strong>not</strong> require child accounts, does{' '}
                <strong>not</strong> collect names, emails, birth dates, locations, photos, or
                voice recordings, and uses <strong>zero</strong> tracking cookies, analytics
                scripts, or third-party ads. All games and Mission badges run locally in your
                browser session only. Links labeled <em>YouTube</em> open an external third-party
                platform governed by YouTube&apos;s own privacy policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
