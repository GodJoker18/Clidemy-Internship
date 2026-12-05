import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Sparkles, X, PlayCircle, Gamepad2, CheckCircle2 } from 'lucide-react';
import { LEARNING_WORLDS } from '../data/clidemyData';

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
      className="py-16 sm:py-24 bg-gradient-to-b from-[#FFFDF7] via-[#F2FAFF] to-[#FFFDF7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E9F9EE] border border-[#9CE5B4] text-[#1E6F4E] text-sm font-extrabold mb-3">
            <Compass className="w-4 h-4" aria-hidden="true" />
            Pick a Planet Adventure
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E3A34]">
            Explore the Learning Worlds
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A665F] font-semibold">
            {ageStage === 'early'
              ? 'Tap any magical world below for gentle stories and cozy nature surprises.'
              : 'Discover how hidden microbes, bright sunshine, electric rides & ocean friends keep Earth healthy!'}
          </p>
        </div>

        {/* 4 Illustrated World Cards */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {LEARNING_WORLDS.map((world, idx) => (
            <motion.article
              key={world.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className={`group rounded-[2.25rem] border-2 ${world.borderColor} bg-gradient-to-br ${world.bgGradient} p-5 sm:p-6 shadow-storybook flex flex-col justify-between transition-all`}
            >
              <div>
                {/* World Illustration */}
                <div className="relative rounded-3xl overflow-hidden mb-5 border-2 border-white shadow-sm bg-white">
                  <img
                    src={world.image}
                    alt={`${world.title} – ${world.subtitle}`}
                    className="w-full h-56 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-sm ${world.badgeBg}`}
                  >
                    {world.tag}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A34]">
                    {world.title}
                  </h3>
                  <span className={`text-sm font-extrabold ${world.accentText}`}>
                    {world.subtitle}
                  </span>
                </div>

                <p className="text-base text-[#3E5B54] font-semibold leading-relaxed mb-4">
                  {world.description}
                </p>

                {/* Age-tailored Mini Callout */}
                <div className="bg-white/80 rounded-2xl p-3.5 border border-white mb-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F] mb-1">
                    {ageStage === 'early' ? 'For Ages 3–5:' : 'For Ages 6–8:'}
                  </p>
                  <p className="text-sm font-bold text-[#1E3A34]">
                    {ageStage === 'early' ? world.ages3to5 : world.ages6to8}
                  </p>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {world.highlights.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/90 text-[#1E3A34] border border-black/5"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedWorld(world)}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-full ${world.accentBg} text-white font-display font-semibold text-base shadow-md hover:brightness-105 active:scale-95 transition-all`}
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Explore {world.title}</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive World Storybook Modal */}
      <AnimatePresence>
        {selectedWorld && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1E3A34]/50 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="world-modal-title"
          >
            <motion.div
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 16 }}
              className="bg-[#FFFDF7] border-4 border-white rounded-[2.25rem] max-w-2xl w-full overflow-hidden shadow-2xl"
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
                  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/95 text-[#1E3A34] flex items-center justify-center shadow-md hover:bg-[#FFF0EC] transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <span
                  className={`absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-sm ${selectedWorld.badgeBg}`}
                >
                  {selectedWorld.tag}
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div>
                  <h3
                    id="world-modal-title"
                    className="font-display text-3xl font-bold text-[#1E3A34]"
                  >
                    Welcome to {selectedWorld.title}!
                  </h3>
                  <p className="text-base font-semibold text-[#3E5B54] mt-2 leading-relaxed">
                    {selectedWorld.description}
                  </p>
                </div>

                <div className="bg-[#FFF9DE] border-2 border-[#FFE47A] rounded-2xl p-4">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#A85000] mb-1">
                    Riya’s Fun Discovery Fact
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#1E3A34]">
                    {selectedWorld.funFact}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedWorld.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E9F9EE] text-[#1E6F4E] text-xs font-extrabold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      {h}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="#play"
                    onClick={() => setSelectedWorld(null)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#38B86D] text-white font-display font-semibold hover:brightness-105"
                  >
                    <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                    <span>Play World Games</span>
                  </a>
                  <a
                    href="#videos"
                    onClick={() => setSelectedWorld(null)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#E6F6FF] text-[#0E5A8A] font-display font-semibold hover:bg-[#CBEFFF]"
                  >
                    <PlayCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Watch Tiny Videos</span>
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
