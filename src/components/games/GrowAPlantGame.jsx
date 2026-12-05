import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Sun } from 'lucide-react';
import GameShell from './GameShell';
import { shuffleAvoidingOrder } from '../../utils/gameUtils';

const ALL_STAGES = [
  { id: 'seed', step: 1, title: 'Seed', emoji: '🌰', desc: 'A tiny sleepy seed tucked into warm soil.' },
  { id: 'roots', step: 2, title: 'Roots', emoji: '🪱', desc: 'Little roots reach down to sip water.' },
  { id: 'stem', step: 3, title: 'Stem', emoji: '🌱', desc: 'A green stem peeks up toward the sky!' },
  { id: 'leaves', step: 4, title: 'Leaves', emoji: '🌿', desc: 'Leaves open wide to catch sunlight!' },
  { id: 'flower', step: 5, title: 'Flower', emoji: '🌻', desc: 'A bright happy flower blooms!' },
];

export default function GrowAPlantGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const stageCount = ageStage === 'early' ? 4 : 5;
  const targetStages =
    ageStage === 'early'
      ? [ALL_STAGES[0], ALL_STAGES[1], ALL_STAGES[2], ALL_STAGES[4]]
      : ALL_STAGES;

  const prevOrderRef = useRef([]);

  const buildShuffled = useCallback(() => {
    const shuffled = shuffleAvoidingOrder(targetStages, prevOrderRef.current, (s) => s.id);
    prevOrderRef.current = shuffled.map((s) => s.id);
    return shuffled;
  }, [stageCount]);

  const [choices, setChoices] = useState(() => buildShuffled());
  const [placedIds, setPlacedIds] = useState([]);
  const [watered, setWatered] = useState(false);
  const [sunlit, setSunlit] = useState(false);
  const [feedback, setFeedback] = useState(
    'Tap the plant stages in the right order from Seed to Flower!'
  );
  const [feedbackTone, setFeedbackTone] = useState('info');

  const restart = useCallback(() => {
    setChoices(buildShuffled());
    setPlacedIds([]);
    setWatered(false);
    setSunlit(false);
    setFeedback('Start at Step 1: Which stage comes first in the soil?');
    setFeedbackTone('info');
  }, [buildShuffled]);

  useEffect(() => {
    restart();
  }, [restart]);

  const sequenceDone = placedIds.length === targetStages.length;
  const isCompleted = sequenceDone && watered && sunlit;

  const handlePickStage = (stage) => {
    if (sequenceDone) return;
    const expectedStage = targetStages[placedIds.length];

    if (stage.id === expectedStage.id) {
      const nextPlaced = [...placedIds, stage.id];
      setPlacedIds(nextPlaced);
      if (nextPlaced.length === targetStages.length) {
        setFeedback('Great order! Now tap Give Water and Give Sunlight to grow your plant!');
      } else {
        setFeedback(`Yes! ${stage.title}: ${stage.desc}`);
      }
      setFeedbackTone('success');
    } else {
      setFeedback(`Not quite! Think what happens next after ${placedIds.length === 0 ? 'planting in soil' : targetStages[placedIds.length - 1].title}.`);
      setFeedbackTone('warn');
    }
  };

  const handleNurture = (kind) => {
    if (!sequenceDone) {
      setFeedback('First arrange the plant growth stages in order!');
      setFeedbackTone('warn');
      return;
    }
    const nextWater = kind === 'water' ? true : watered;
    const nextSun = kind === 'sun' ? true : sunlit;
    if (kind === 'water') setWatered(true);
    if (kind === 'sun') setSunlit(true);

    if (nextWater && nextSun) {
      setFeedback('Wonderful! Your plant drank cool water, soaked up sunshine, and bloomed!');
      setFeedbackTone('success');
      if (onComplete) onComplete(game.id);
    } else if (kind === 'water') {
      setFeedback('Splash! Now tap Give Sunlight so your plant can bloom!');
      setFeedbackTone('info');
    } else {
      setFeedback('Warm sunshine! Now tap Give Water so the roots can drink!');
      setFeedbackTone('info');
    }
  };

  const growthLevel = placedIds.length + (watered ? 1 : 0) + (sunlit ? 1 : 0);
  const totalSteps = targetStages.length + 2;

  return (
    <GameShell
      game={game}
      ageStage={ageStage}
      onChangeAgeStage={onChangeAgeStage}
      onBack={onBack}
      onRestart={restart}
      onSurpriseMe={onSurpriseMe}
      progressCurrent={growthLevel}
      progressTotal={totalSteps}
      progressLabel={`${growthLevel}/${totalSteps} growth steps`}
      scoreLabel={isCompleted ? 'Full Bloom! 🌻' : 'Growing...'}
      feedback={feedback}
      feedbackTone={feedbackTone}
      isCompleted={isCompleted}
      completionMessage="Wonderful! Your plant is growing tall and blooming bright!"
    >
      <div className="grid lg:grid-cols-12 gap-6 items-center">
        {/* Left: Sequence Builder & Water/Sun Controls */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F] mb-2">
              1. Arrange Growth Order ({placedIds.length}/{targetStages.length})
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2.5">
              {targetStages.map((stage, idx) => {
                const isFilled = idx < placedIds.length;
                return (
                  <div
                    key={stage.id}
                    className={`rounded-2xl border-2 p-3 text-center transition-all ${
                      isFilled
                        ? 'bg-[#E9F9EE] border-[#38B86D]'
                        : idx === placedIds.length
                        ? 'bg-[#FFF9DE] border-dashed border-[#FF9A3C]'
                        : 'bg-[#F7FCF9] border-dashed border-[#DCECE4]'
                    }`}
                  >
                    <span className="text-[11px] font-extrabold text-[#4A665F] block mb-1">
                      Step {idx + 1}
                    </span>
                    {isFilled ? (
                      <>
                        <span className="text-2xl block" aria-hidden="true">
                          {stage.emoji}
                        </span>
                        <span className="text-xs font-extrabold text-[#1E6F4E]">
                          {stage.title}
                        </span>
                      </>
                    ) : (
                      <span className="text-lg text-[#9BB5AD]" aria-hidden="true">
                        ?
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {!sequenceDone && (
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F] mb-2">
                Tap the next stage:
              </p>
              <div className="flex flex-wrap gap-2.5">
                {choices
                  .filter((c) => !placedIds.includes(c.id))
                  .map((stage) => (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => handlePickStage(stage)}
                      className="px-4 py-3 rounded-2xl bg-white border-2 border-[#9CE5B4] hover:bg-[#E9F9EE] font-extrabold text-sm sm:text-base text-[#1E3A34] flex items-center gap-2 shadow-sm transition-transform hover:scale-105"
                    >
                      <span className="text-2xl" aria-hidden="true">
                        {stage.emoji}
                      </span>
                      <span>{stage.title}</span>
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* Water & Sunlight Interactions */}
          <div className="pt-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F] mb-2">
              2. Help Your Plant Grow!
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleNurture('water')}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-display font-semibold text-base border-2 transition-all ${
                  watered
                    ? 'bg-[#59C3F7] text-[#1E3A34] border-[#1E3A34]'
                    : 'bg-[#E6F6FF] hover:bg-[#CBEFFF] text-[#0E5A8A] border-[#AEE2FF]'
                }`}
              >
                <Droplets className="w-5 h-5" aria-hidden="true" />
                <span>{watered ? 'Watered! 💧' : 'Give Water'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNurture('sun')}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-display font-semibold text-base border-2 transition-all ${
                  sunlit
                    ? 'bg-[#FFC93C] text-[#1E3A34] border-[#1E3A34]'
                    : 'bg-[#FFF9DE] hover:bg-[#FFE8A3] text-[#8A4600] border-[#FFE47A]'
                }`}
              >
                <Sun className="w-5 h-5" aria-hidden="true" />
                <span>{sunlit ? 'Sunny! ☀️' : 'Give Sunlight'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Animated SVG Growing Plant */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border-2 border-[#9CE5B4] bg-gradient-to-b from-[#E6F6FF] to-[#FFFDF7] p-4 text-center">
            <svg viewBox="0 0 260 220" className="w-full max-w-[260px] mx-auto h-auto">
              {/* Sunbeams if sunlit */}
              <motion.circle
                cx="215"
                cy="42"
                r="22"
                fill="#FFC93C"
                animate={{ scale: sunlit ? [1, 1.12, 1] : 1, opacity: sunlit ? 1 : 0.35 }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
              {/* Raindrops if watered */}
              {watered && (
                <motion.g
                  animate={{ y: [0, 14, 0], opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                >
                  <circle cx="95" cy="58" r="4" fill="#59C3F7" />
                  <circle cx="115" cy="46" r="4" fill="#59C3F7" />
                  <circle cx="155" cy="60" r="4" fill="#59C3F7" />
                </motion.g>
              )}

              {/* Soil */}
              <rect x="20" y="166" width="220" height="44" rx="16" fill="#9A6B4C" />
              <rect x="20" y="162" width="220" height="12" rx="6" fill="#7D5236" />

              {/* Seed */}
              {placedIds.length >= 1 && (
                <ellipse cx="130" cy="176" rx="12" ry="8" fill="#E3A857" />
              )}

              {/* Roots */}
              {placedIds.includes('roots') && (
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  d="M130 182 Q120 194 108 202 M130 182 Q132 196 132 206 M130 182 Q142 194 154 201"
                  stroke="#FFE4B5"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
              )}

              {/* Stem */}
              {placedIds.length >= 2 && (
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                  d={isCompleted ? 'M130 165 Q128 120 130 74' : 'M130 165 Q129 140 130 116'}
                  stroke="#38B86D"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                />
              )}

              {/* Leaves */}
              {(placedIds.includes('leaves') || placedIds.length >= 3) && (
                <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }}>
                  <ellipse cx="108" cy="126" rx="20" ry="10" transform="rotate(-24 108 126)" fill="#38B86D" />
                  <ellipse cx="152" cy="116" rx="20" ry="10" transform="rotate(24 152 116)" fill="#9CE5B4" />
                </motion.g>
              )}

              {/* Blooming Flower */}
              {placedIds.includes('flower') && (
                <motion.g
                  initial={{ scale: 0 }}
                  animate={{ scale: isCompleted ? 1.15 : 0.8 }}
                  style={{ transformOrigin: '130px 68px' }}
                >
                  <circle cx="130" cy="46" r="14" fill="#FF7E67" />
                  <circle cx="150" cy="58" r="14" fill="#FF9A3C" />
                  <circle cx="144" cy="80" r="14" fill="#FF7E67" />
                  <circle cx="116" cy="80" r="14" fill="#FF9A3C" />
                  <circle cx="110" cy="58" r="14" fill="#FF7E67" />
                  <circle cx="130" cy="64" r="14" fill="#FFC93C" />
                  <circle cx="125" cy="62" r="2" fill="#1E3A34" />
                  <circle cx="135" cy="62" r="2" fill="#1E3A34" />
                  <path d="M125 68 Q130 73 135 68" stroke="#1E3A34" strokeWidth="2" fill="none" strokeLinecap="round" />
                </motion.g>
              )}
            </svg>
            <p className="text-xs font-extrabold text-[#1E6F4E] mt-1">
              {isCompleted
                ? 'Sunflower is smiling in full bloom!'
                : 'Complete the stages + add water & sun to bloom!'}
            </p>
          </div>
        </div>
      </div>
    </GameShell>
  );
}
