import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Heart, Sparkles, Sun, Volume2, MessageCircleHeart, ArrowRight } from 'lucide-react';
import { RIYA_TRAITS } from '../data/clidemyData';

const ICON_MAP = {
  Search,
  Heart,
  Sparkles,
  Sun,
};

const RIYA_GREETINGS = [
  "Hi friend! I'm Riya! Ready to shrink down into Microbes Forest or zoom through Solar City with me?",
  'Did you know tiny friendly microbes turn fallen leaves into cozy soil food for tall trees?',
  'Every time you turn off an extra light or water a thirsty sprout, you help our whole Earth smile!',
];

export default function MeetRiyaSection({ ageStage }) {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [speaking, setSpeaking] = useState(false);

  const handleReadAloud = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(RIYA_GREETINGS[greetingIndex]);
    utterance.rate = 0.95;
    utterance.pitch = 1.15;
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
    <section id="meet-riya" className="py-16 sm:py-24 bg-[#FFFDF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF0EC] border border-[#FFB5A7] text-[#B93822] text-sm font-extrabold mb-3">
            <MessageCircleHeart className="w-4 h-4" aria-hidden="true" />
            Say Hello to Riya
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E3A34]">
            Meet Your New Adventure Buddy!
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A665F] font-semibold">
            {ageStage === 'early'
              ? 'Tap Riya’s speech bubble to hear a friendly story clue!'
              : 'Riya loves exploring real-world nature science with curious minds like yours.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Riya Large Character Portrait + Interactive Speech Bubble */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="bg-gradient-to-br from-[#FFF9DE] via-[#FFFDF7] to-[#E6F6FF] border-2 border-[#FFE47A] rounded-[2.5rem] p-5 sm:p-6 shadow-storybook">
              <div className="relative rounded-3xl overflow-hidden bg-white border-2 border-white shadow-sm mb-5">
                <img
                  src="/images/riya-buddy.jpg"
                  alt="Riya waving warmly with her yellow explorer cap, green vest, and magnifying glass"
                  className="w-full h-auto object-cover aspect-square"
                />
              </div>

              {/* Speech Bubble */}
              <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-[#AEE2FF] relative shadow-sm">
                <p className="text-base sm:text-lg font-bold text-[#1E3A34] leading-relaxed">
                  “{RIYA_GREETINGS[greetingIndex]}”
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleNextGreeting}
                    className="px-4 py-2 rounded-full bg-[#E6F6FF] hover:bg-[#CBEFFF] text-[#0E5A8A] text-sm font-extrabold transition-colors"
                  >
                    Ask Riya More ✨
                  </button>
                  <button
                    type="button"
                    onClick={handleReadAloud}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-extrabold transition-colors ${
                      speaking
                        ? 'bg-[#38B86D] text-white'
                        : 'bg-[#FFF3E4] hover:bg-[#FFE3BE] text-[#A85000]'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    <span>{speaking ? 'Speaking...' : 'Listen to Riya'}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Character Feature Cards + CTA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              {RIYA_TRAITS.map((trait, index) => {
                const IconComponent = ICON_MAP[trait.iconName] || Sparkles;
                return (
                  <motion.div
                    key={trait.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    whileHover={{ y: -4 }}
                    className={`${trait.bg} border-2 ${trait.border} rounded-3xl p-5 sm:p-6 shadow-card transition-shadow`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl ${trait.iconBg} text-white flex items-center justify-center shadow-sm mb-4`}
                    >
                      <IconComponent className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#1E3A34] mb-1.5">
                      {trait.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#3E5B54] font-semibold leading-relaxed">
                      {trait.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="bg-[#E9F9EE] border-2 border-[#9CE5B4] rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1E3A34]">
                  Ready to step into Riya’s backpack?
                </h3>
                <p className="text-sm sm:text-base text-[#3E5B54] font-semibold">
                  Four colorful learning worlds are waiting for you to explore!
                </p>
              </div>
              <a
                href="#worlds"
                className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FF7E67] hover:bg-[#F56A51] text-white font-display font-semibold text-base shadow-pill-orange transition-transform hover:scale-105"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
