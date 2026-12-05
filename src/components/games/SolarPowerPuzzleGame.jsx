import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import GameShell from './GameShell';
import { shuffleAvoidingOrder } from '../../utils/gameUtils';

const BASE_CHAIN = [
  { id: 'sun', title: 'Sun', emoji: '☀️', explain: '1. The bright Sun beams warm sunlight down to Earth!' },
  { id: 'panel', title: 'Solar Panel', emoji: '🔆', explain: '2. Solar Panels catch sunlight and turn it into clean electricity!' },
  { id: 'battery', title: 'Energy Storage', emoji: '🔋', explain: '3. A solar Battery stores extra electricity for cloudy days and night!' },
  { id: 'home', title: 'Happy Home', emoji: '🏡', explain: '4. Clean solar power flows into our Home with zero smoke!' },
  { id: 'lamp', title: 'Warm Lamp', emoji: '💡', explain: '5. Lights, fans, and toys shine brightly using sun power!' },
];

export default function SolarPowerPuzzleGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const stepCount = ageStage === 'early' ? 4 : 5;
  const sequence = BASE_CHAIN.slice(0, stepCount);
  const prevOrderRef = useRef([]);

  const buildDeck = useCallback(() => {
    const shuffled = shuffleAvoidingOrder(sequence, prevOrderRef.current, (s) => s.id);
    prevOrderRef.current = shuffled.map((s) => s.id);
    return shuffled;
  }, [stepCount]);

  const [tiles, setTiles] = useState(() => buildDeck());
  const [placedIds, setPlacedIds] = useState([]);
  const [feedback, setFeedback] = useState(
    'Tap the solar energy pieces in order starting from the Sun!'
  );
  const [feedbackTone, setFeedbackTone] = useState('info');

  const restart = useCallback(() => {
    setTiles(buildDeck());
    setPlacedIds([]);
    setFeedback('Let’s connect Solar City! Which piece starts the clean energy journey?');
    setFeedbackTone('info');
  }, [buildDeck]);

  useEffect(() => {
    restart();
  }, [restart]);

  const isCompleted = placedIds.length === sequence.length;

  const handleTileTap = (tile) => {
    if (isCompleted) return;
    const expected = sequence[placedIds.length];

    if (tile.id === expected.id) {
      const nextPlaced = [...placedIds, tile.id];
      setPlacedIds(nextPlaced);
      setFeedback(tile.explain);
      setFeedbackTone('success');

      if (nextPlaced.length === sequence.length && onComplete) {
        onComplete(game.id);
      }
    } else {
      setFeedback(
        `Almost! Hint: Right after ${
          placedIds.length === 0 ? 'the start' : sequence[placedIds.length - 1].title
        }, think where the sunbeams travel next!`
      );
      setFeedbackTone('warn');
    }
  };

  return (
    <GameShell
      game={game}
      ageStage={ageStage}
      onChangeAgeStage={onChangeAgeStage}
      onBack={onBack}
      onRestart={restart}
      onSurpriseMe={onSurpriseMe}
      progressCurrent={placedIds.length}
      progressTotal={sequence.length}
      progressLabel={`${placedIds.length}/${sequence.length} connected`}
      scoreLabel={isCompleted ? 'Power On! ⚡' : 'Building Circuit'}
      feedback={feedback}
      feedbackTone={feedbackTone}
      isCompleted={isCompleted}
      completionMessage="Zap! Solar City lights up cleanly using sunshine!"
    >
      {/* Energy Path Slots */}
      <div className="bg-gradient-to-r from-[#FFF9DE] via-[#E6F6FF] to-[#E9F9EE] border-2 border-[#FFE47A] rounded-3xl p-4 sm:p-6 mb-5">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {sequence.map((step, idx) => {
            const filled = idx < placedIds.length;
            return (
              <React.Fragment key={step.id}>
                <motion.div
                  animate={isCompleted ? { scale: [1, 1.04, 1] } : undefined}
                  transition={{ duration: 2, repeat: Infinity, delay: idx * 0.15 }}
                  className={`w-24 sm:w-28 h-28 rounded-2xl border-2 p-2.5 flex flex-col items-center justify-center text-center transition-all ${
                    filled
                      ? 'bg-white border-[#38B86D] shadow-md'
                      : idx === placedIds.length
                      ? 'bg-white/80 border-dashed border-[#FF9A3C]'
                      : 'bg-white/50 border-dashed border-[#DCECE4]'
                  }`}
                >
                  {filled ? (
                    <>
                      <span className="text-3xl mb-1" aria-hidden="true">
                        {step.emoji}
                      </span>
                      <span className="text-xs font-extrabold text-[#1E3A34] leading-tight">
                        {step.title}
                      </span>
                    </>
                  ) : (
                    <span className="text-xs font-extrabold text-[#8EA69F]">Slot {idx + 1}</span>
                  )}
                </motion.div>

                {idx < sequence.length - 1 && (
                  <ArrowRight
                    className={`w-5 h-5 shrink-0 ${
                      idx < placedIds.length - 1 ? 'text-[#38B86D]' : 'text-[#A0B8B0]'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {isCompleted && (
          <div className="mt-4 bg-white/90 rounded-2xl p-4 border border-[#9CE5B4] flex items-start gap-2.5">
            <Zap className="w-5 h-5 text-[#FF9A3C] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm font-bold text-[#1E3A34]">
              <strong>How Solar Energy Works:</strong> Sunlight hits the Solar Panel to make clean
              electricity, extra power charges the Energy Storage battery, and your Home stays bright
              day and night!
            </p>
          </div>
        )}
      </div>

      {/* Shuffled Energy Piece Buttons */}
      {!isCompleted && (
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F] mb-2.5">
            Tap the next piece in the Solar Power chain:
          </p>
          <div className="flex flex-wrap gap-3">
            {tiles
              .filter((t) => !placedIds.includes(t.id))
              .map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handleTileTap(tile)}
                  className="px-4 py-3 rounded-2xl bg-white border-2 border-[#FFC88A] hover:bg-[#FFF9DE] font-extrabold text-sm sm:text-base text-[#1E3A34] flex items-center gap-2 shadow-sm transition-transform hover:scale-105"
                >
                  <span className="text-2xl" aria-hidden="true">
                    {tile.emoji}
                  </span>
                  <span>{tile.title}</span>
                </button>
              ))}
          </div>
        </div>
      )}
    </GameShell>
  );
}
