import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, X, PlayCircle, Gamepad2, ArrowRight } from 'lucide-react';
import { LEARNING_WORLDS } from '../data/clidemyData';

const ACTION_LABELS = {
  'microbes-forest': 'Explore Forest',
  'solar-city': 'Explore Solar City',
  'ev-street': 'Explore EV Street',
  'ocean-adventure': 'Explore Ocean',
};

export default function LearningWorldsSection({ ageStage }) {
  const [selectedWorld, setSelectedWorld] = useState(null);

  useEffect(() => {
    if (!selectedWorld) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedWorld(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedWorld]);

  return (
    <section
      id="worlds"
      className="py-16 sm:py-24 bg-[#F2FAFF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#AEE2FF] text-[#0E5A8A] text-[15px] font-extrabold mb-3">
            <Compass className="w-5 h-5" aria-hidden="true" />
            <span>4 Learning Worlds</span>
          </span>
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold text-[#1E3A34]">
            Explore the Learning Worlds
          </h2>
          <p className="mt-3 text-[18px] sm:text-[20px] text-[#3E5B54] font-semibold">
            {ageStage === 'early'
              ? 'Tap any big picture card to visit a magical nature world!'
              : 'Click any world card to discover how microbes, sunlight, electric rides, and oceans work.'}
          </p>
        </div>

        {/* 4 Large Entire-Card-Clickable Illustrated World Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {LEARNING_WORLDS.map((world, idx) => {
            const ctaText = ACTION_LABELS[world.id] || `Explore ${world.title}`;
            return (
              <motion.button
                key={world.id}
                type="button"
                onClick={() => setSelectedWorld(world)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.99 }}
                className={`group text-left rounded-[2.25rem] border-2 ${world.borderColor} bg-gradient-to-br ${world.bgGradient} p-5 sm:p-7 shadow-storybook flex flex-col justify-between transition-all cursor-pointer`}
              >
                <div className="w-full">
                  {/* Large Clean Illustration (no overlaid clutter) */}
                  <div className="rounded-3xl overflow-hidden mb-5 border-2 border-white shadow-sm bg-white">
                    <img
                      src={world.image}
                      alt={`${world.title} – ${world.subtitle}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-60 sm:h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* World Tag */}
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-[14px] font-extrabold mb-3 ${world.badgeBg}`}
                  >
                    {world.tag}
                  </span>

                  {/* Large Readable Title */}
                  <h3 className="font-display text-[24px] sm:text-[26px] font-bold text-[#1E3A34] mb-2">
                    {world.title}
                  </h3>

                  {/* One Short Simple Description */}
                  <p className="text-[18px] text-[#3E5B54] font-semibold leading-relaxed mb-6">
                    {ageStage === 'early' ? world.ages3to5 : world.ages6to8}
                  </p>
                </div>

                {/* Clear Big Explore Button */}
                <span
                  className={`w-full sm:w-auto min-h-[54px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full ${world.accentBg} text-white font-display font-semibold text-[18px] sm:text-[19px] shadow-md group-hover:brightness-105 transition-all`}
                >
                  <span>{ctaText}</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Interactive World Discovery Modal */}
      <AnimatePresence>
        {selectedWorld && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1E3A34]/55 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="world-modal-title"
          >
            <motion.div
              initial={{ scale: 0.94, y: 14 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 14 }}
              className="bg-[#FFFDF7] border-4 border-white rounded-[2.25rem] max-w-2xl w-full overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto"
            >
              <div className="relative">
                <img
                  src={selectedWorld.image}
                  alt={selectedWorld.title}
                  className="w-full h-56 sm:h-64 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedWorld(null)}
                  aria-label="Close world preview"
                  className="absolute top-4 right-4 min-w-[48px] min-h-[48px] rounded-full bg-white text-[#1E3A34] flex items-center justify-center shadow-lg hover:bg-[#FFF0EC] transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-[14px] font-extrabold mb-2 ${selectedWorld.badgeBg}`}
                  >
                    {selectedWorld.tag}
                  </span>
                  <h3
                    id="world-modal-title"
                    className="font-display text-[28px] sm:text-[32px] font-bold text-[#1E3A34]"
                  >
                    Welcome to {selectedWorld.title}!
                  </h3>
                  <p className="text-[18px] font-semibold text-[#3E5B54] mt-2 leading-relaxed">
                    {selectedWorld.description}
                  </p>
                </div>

                <div className="bg-[#FFF9DE] border-2 border-[#FFE47A] rounded-2xl p-4 sm:p-5">
                  <p className="text-[14px] font-extrabold uppercase tracking-wider text-[#8A4600] mb-1">
                    Riya’s Fun Fact
                  </p>
                  <p className="text-[18px] font-bold text-[#1E3A34]">{selectedWorld.funFact}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href="#play"
                    onClick={() => setSelectedWorld(null)}
                    className="min-h-[54px] flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#38B86D] hover:bg-[#2DA45E] text-white font-display font-semibold text-[18px]"
                  >
                    <Gamepad2 className="w-5 h-5" aria-hidden="true" />
                    <span>Play Game</span>
                  </a>
                  <a
                    href="#videos"
                    onClick={() => setSelectedWorld(null)}
                    className="min-h-[54px] flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#E6F6FF] hover:bg-[#CBEFFF] text-[#0E5A8A] font-display font-semibold text-[18px]"
                  >
                    <PlayCircle className="w-5 h-5" aria-hidden="true" />
                    <span>Watch Now</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
