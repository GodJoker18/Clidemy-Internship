import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Heart, Sparkles, Sun, Volume2, MessageCircleHeart, Compass } from 'lucide-react';
import { RIYA_TRAITS } from '../data/clidemyData';

const ICON_MAP = {
  Search,
  Heart,
  Sparkles,
  Sun,
};

const RIYA_GREETINGS = [
  "Hi friend! I'm Riya! Want to explore Microbes Forest or Solar City with me?",
  'Tiny friendly microbes turn fallen leaves into food for tall trees!',
  'Every time you water a plant or turn off a light, Earth smiles!',
];

export default function MeetRiyaSection({ ageStage }) {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleReadAloud = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(RIYA_GREETINGS[greetingIndex]);
    utterance.rate = 0.92;
    utterance.pitch = 1.12;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleNextGreeting = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
    setGreetingIndex((prev) => (prev + 1) % RIYA_GREETINGS.length);
  };

  return (
    <section id="meet-riya" className="py-16 sm:py-24 bg-[#FFFDF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF0EC] border border-[#FFB5A7] text-[#B93822] text-[15px] font-extrabold mb-3">
            <MessageCircleHeart className="w-5 h-5" aria-hidden="true" />
            <span>Your Guide</span>
          </span>
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold text-[#1E3A34]">
            Meet Your New Adventure Buddy!
          </h2>
          <p className="mt-3 text-[18px] sm:text-[20px] text-[#3E5B54] font-semibold">
            {ageStage === 'early'
              ? 'Tap the yellow or blue buttons below to hear Riya say hello!'
              : 'Riya is your friendly guide to nature, clean energy, and planet science.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Riya Portrait + Large Speech Controls */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="bg-[#FFF9DE] border-2 border-[#FFE47A] rounded-[2.5rem] p-5 sm:p-6 shadow-storybook">
              <div className="rounded-3xl overflow-hidden bg-white border-2 border-white shadow-sm mb-5">
                <img
                  src="/images/riya-buddy.webp"
                  alt="Riya waving warmly with her yellow explorer cap, green vest, and magnifying glass"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover aspect-square"
                />
              </div>

              <div className="bg-white rounded-3xl p-5 border-2 border-[#AEE2FF] shadow-sm">
                <p className="text-[18px] sm:text-[20px] font-bold text-[#1E3A34] leading-relaxed">
                  “{RIYA_GREETINGS[greetingIndex]}”
                </p>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleReadAloud}
                    className={`min-h-[52px] flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-[18px] font-display font-semibold transition-all ${
                      speaking
                        ? 'bg-[#38B86D] text-white'
                        : 'bg-[#FFC93C] hover:bg-[#F5BC22] text-[#1E3A34]'
                    }`}
                  >
                    <Volume2 className="w-5 h-5" aria-hidden="true" />
                    <span>{speaking ? 'Listening...' : 'Listen'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextGreeting}
                    className="min-h-[52px] flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#E6F6FF] hover:bg-[#CBEFFF] text-[#0E5A8A] text-[18px] font-display font-semibold transition-colors"
                  >
                    <span>Next Story</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 4 Clear Trait Cards + Big CTA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
              {RIYA_TRAITS.map((trait, index) => {
                const IconComponent = ICON_MAP[trait.iconName] || Sparkles;
                return (
                  <motion.div
                    key={trait.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    className={`${trait.bg} border-2 ${trait.border} rounded-3xl p-6 shadow-card`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl ${trait.iconBg} text-white flex items-center justify-center shadow-sm mb-4`}
                    >
                      <IconComponent className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#1E3A34] mb-2">
                      {trait.title}
                    </h3>
                    <p className="text-[18px] text-[#3E5B54] font-semibold leading-relaxed">
                      {trait.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="bg-[#E9F9EE] border-2 border-[#9CE5B4] rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <h3 className="font-display text-[22px] sm:text-[25px] font-bold text-[#1E3A34]">
                  Ready to explore with Riya?
                </h3>
                <p className="text-[18px] text-[#3E5B54] font-semibold">
                  Pick a colorful world below!
                </p>
              </div>
              <a
                href="#worlds"
                className="w-full sm:w-auto min-h-[56px] shrink-0 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#38B86D] hover:bg-[#2DA45E] text-white font-display font-semibold text-[19px] shadow-pill hover:scale-[1.03] active:scale-95 transition-all"
              >
                <Compass className="w-5 h-5" aria-hidden="true" />
                <span>Start Exploring</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
