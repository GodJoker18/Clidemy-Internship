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
      className="py-16 sm:py-24 bg-[#E9F9EE]/55 relative overflow-hidden"
    >
      <CelebrationBurst active={celebrating} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#9CE5B4] text-[#1E6F4E] text-[15px] font-extrabold mb-3">
            <Award className="w-5 h-5" aria-hidden="true" />
            <span>Earth Hero Missions</span>
          </span>
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold text-[#1E3A34]">
            Can You Become a Little Earth Hero?
          </h2>
          <p className="mt-3 text-[18px] sm:text-[20px] text-[#3E5B54] font-semibold">
            Try a kind planet mission today, then tap <strong>“I Did It!”</strong> to earn a badge!
          </p>
        </div>

        {/* Badge Progress Shelf */}
        <div className="bg-white border-2 border-[#9CE5B4] rounded-3xl p-5 sm:p-6 shadow-card mb-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#FFC93C] text-[#1E3A34] flex items-center justify-center shadow-sm shrink-0">
              <Award className="w-8 h-8" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#1E3A34]">
                Your Badge Shelf: {completed.length} / {EARTH_MISSIONS.length} Earned
              </h3>
              <p className="text-[16px] font-bold text-[#4A665F]">
                {completed.length === EARTH_MISSIONS.length
                  ? 'Amazing! You unlocked every Little Earth Hero badge today!'
                  : 'Complete a mission below to unlock its star badge.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {EARTH_MISSIONS.map((m) => {
              const earned = completed.includes(m.id);
              return (
                <span
                  key={m.id}
                  className={`px-3.5 py-1.5 rounded-full text-[14px] font-extrabold border transition-all ${
                    earned
                      ? 'bg-[#1E6F4E] text-white border-[#1E6F4E] shadow-sm'
                      : 'bg-[#F7FCF9] text-[#3E5B54] border-[#DCECE4]'
                  }`}
                >
                  {earned ? `⭐ ${m.badgeName}` : m.badgeName}
                </span>
              );
            })}
          </div>
        </div>

        {/* 4 Clear Mission Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EARTH_MISSIONS.map((mission, idx) => {
            const Icon = MISSION_ICONS[mission.iconName] || Sparkles;
            const isDone = completed.includes(mission.id);

            return (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className={`${mission.bg} border-2 ${
                  isDone ? 'border-[#38B86D] ring-2 ring-[#9CE5B4]' : mission.border
                } rounded-[2rem] p-5 sm:p-6 shadow-card flex flex-col justify-between transition-all`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className={`w-14 h-14 rounded-2xl ${mission.accent} text-white flex items-center justify-center shadow-sm`}
                    >
                      <Icon className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <span className="px-3.5 py-1 rounded-full bg-white text-[14px] font-extrabold text-[#1E3A34] border border-black/5">
                      {mission.xp}
                    </span>
                  </div>

                  <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#1E3A34] mb-2">
                    {mission.title}
                  </h3>
                  <p className="text-[18px] font-semibold text-[#3E5B54] leading-relaxed mb-5">
                    {mission.steps}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleMission(mission.id)}
                  className={`w-full min-h-[54px] py-3.5 px-4 rounded-full font-display font-semibold text-[18px] inline-flex items-center justify-center gap-2 transition-all ${
                    isDone
                      ? 'bg-[#1E6F4E] text-white shadow-pill'
                      : 'bg-white text-[#1E3A34] border-2 border-[#DCECE4] hover:border-[#1E6F4E] hover:bg-[#E9F9EE]'
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>{isDone ? 'Badge Earned!' : 'I Did It!'}</span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
