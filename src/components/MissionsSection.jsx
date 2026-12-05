import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Lightbulb, Recycle, Sparkles, Award, CheckCircle2 } from 'lucide-react';
import { EARTH_MISSIONS } from '../data/clidemyData';
import { CelebrationBurst } from './Decorations';

const MISSION_ICONS = {
  Droplets,
  Lightbulb,
  Recycle,
  Sparkles,
};

export default function MissionsSection() {
  const [completed, setCompleted] = useState([]);
  const [celebrating, setCelebrating] = useState(false);

  const toggleMission = (id) => {
    const alreadyDone = completed.includes(id);
    if (alreadyDone) {
      setCompleted((prev) => prev.filter((item) => item !== id));
      return;
    }
    setCompleted((prev) => [...prev, id]);
    setCelebrating(true);
    setTimeout(() => setCelebrating(false), 1400);
  };

  return (
    <section
      id="missions"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#FFFDF7] via-[#E9F9EE]/60 to-[#FFFDF7] relative overflow-hidden"
    >
      <CelebrationBurst active={celebrating} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E9F9EE] border border-[#9CE5B4] text-[#1E6F4E] text-sm font-extrabold mb-3">
            <Award className="w-4 h-4" aria-hidden="true" />
            Real-World Earth Hero Challenges
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E3A34]">
            Can You Become a Little Earth Hero?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A665F] font-semibold">
            Try a kind planet mission at home today, then tap{' '}
            <span className="text-[#1E6F4E] font-extrabold">“I Did It!”</span> to unlock your
            reward badge!
          </p>
        </div>

        {/* Badge Progress Shelf */}
        <div className="bg-white border-2 border-[#9CE5B4] rounded-3xl p-4 sm:p-5 shadow-card mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FFC93C] text-[#1E3A34] flex items-center justify-center shadow-sm">
              <Award className="w-7 h-7" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-lg sm:text-xl font-bold text-[#1E3A34]">
                Your Earth Hero Badge Shelf: {completed.length} / {EARTH_MISSIONS.length} Earned
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#4A665F]">
                {completed.length === EARTH_MISSIONS.length
                  ? 'Amazing! You unlocked every Little Earth Hero badge today!'
                  : 'Complete any mission below with an adult or on your own to earn its badge.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {EARTH_MISSIONS.map((m) => {
              const earned = completed.includes(m.id);
              return (
                <span
                  key={m.id}
                  className={`px-3 py-1.5 rounded-full text-xs font-extrabold border transition-all ${
                    earned
                      ? 'bg-[#38B86D] text-white border-[#38B86D] shadow-sm'
                      : 'bg-[#F7FCF9] text-[#8EA69F] border-[#DCECE4]'
                  }`}
                >
                  {earned ? `⭐ ${m.badgeName}` : m.badgeName}
                </span>
              );
            })}
          </div>
        </div>

        {/* 4 Illustrated Mission Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {EARTH_MISSIONS.map((mission, idx) => {
            const Icon = MISSION_ICONS[mission.iconName] || Sparkles;
            const isDone = completed.includes(mission.id);

            return (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                whileHover={{ y: -5 }}
                className={`${mission.bg} border-2 ${
                  isDone ? 'border-[#38B86D] ring-2 ring-[#9CE5B4]' : mission.border
                } rounded-[2rem] p-5 shadow-card flex flex-col justify-between transition-all`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl ${mission.accent} text-white flex items-center justify-center shadow-sm`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white text-xs font-extrabold text-[#1E3A34] border border-black/5">
                      {mission.xp}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#1E3A34] mb-2">
                    {mission.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#3E5B54] leading-relaxed mb-3">
                    {mission.steps}
                  </p>
                  <p className="text-xs font-bold text-[#4A665F] bg-white/80 rounded-2xl p-3 mb-5">
                    💡 {mission.tip}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleMission(mission.id)}
                  className={`w-full py-3 rounded-full font-display font-semibold text-base inline-flex items-center justify-center gap-2 transition-all ${
                    isDone
                      ? 'bg-[#38B86D] text-white shadow-pill'
                      : 'bg-white text-[#1E3A34] border-2 border-[#DCECE4] hover:border-[#38B86D] hover:bg-[#E9F9EE]'
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>{isDone ? `${mission.badgeName} Unlocked!` : 'I Did It!'}</span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
