import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import GameShell from './GameShell';
import { shuffleAvoidingOrder } from '../../utils/gameUtils';

const FOOD_CHAINS = [
  {
    id: 'meadow',
    title: 'Sunny Meadow Chain',
    links: [
      { id: 'sun', title: 'Sun', emoji: '☀️', explain: 'The Sun shines energy onto the meadow!' },
      { id: 'plant', title: 'Clover Plant', emoji: '🌱', explain: 'Plants use sunlight to grow crisp green leaves!' },
      { id: 'rabbit', title: 'Rabbit', emoji: '🐰', explain: 'Rabbits nibble tasty plants for energy!' },
      { id: 'fox', title: 'Red Fox', emoji: '🦊', explain: 'Foxes are larger woodland hunters at the top of this chain!' },
    ],
  },
  {
    id: 'ocean',
    title: 'Blue Ocean Chain',
    links: [
      { id: 'sun-o', title: 'Sun', emoji: '☀️', explain: 'Sunlight warms the top of the ocean!' },
      { id: 'kelp', title: 'Seaweed', emoji: '🌿', explain: 'Seaweed uses sunlight to grow underwater!' },
      { id: 'fish', title: 'Little Fish', emoji: '🐟', explain: 'Little fish munch seaweed and plankton!' },
      { id: 'seal', title: 'Sea Seal', emoji: '🦭', explain: 'Seals swim swiftly to catch fish for dinner!' },
    ],
  },
  {
    id: 'forest',
    title: 'Tall Forest Chain',
    links: [
      { id: 'sun-f', title: 'Sun', emoji: '☀️', explain: 'The Sun feeds tall oak trees with light!' },
      { id: 'acorn', title: 'Oak Acorns', emoji: '🌰', explain: 'Oak trees grow crunchy acorns on their branches!' },
      { id: 'squirrel', title: 'Squirrel', emoji: '🐿️', explain: 'Squirrels gather acorns to stay energetic!' },
      { id: 'owl', title: 'Forest Owl', emoji: '🦉', explain: 'Owls soar through the quiet night forest!' },
    ],
  },
];

export default function FoodChainBuilderGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const [chainIdx, setChainIdx] = useState(0);
  const prevOrderRef = useRef([]);
  const activeChain = FOOD_CHAINS[chainIdx];
  const targetLinks = ageStage === 'early' ? activeChain.links.slice(0, 3) : activeChain.links;

  const buildCards = useCallback(() => {
    const shuffled = shuffleAvoidingOrder(targetLinks, prevOrderRef.current, (l) => l.id);
    prevOrderRef.current = shuffled.map((l) => l.id);
    return shuffled;
  }, [chainIdx, ageStage]);

  const [cards, setCards] = useState(() => buildCards());
  const [placedIds, setPlacedIds] = useState([]);
  const [feedback, setFeedback] = useState(
    'Tap the cards in order starting with where all nature energy begins!'
  );
  const [feedbackTone, setFeedbackTone] = useState('info');

  const restart = useCallback(() => {
    setCards(buildCards());
    setPlacedIds([]);
    setFeedback(`Building ${activeChain.title}! Who gives energy first?`);
    setFeedbackTone('info');
  }, [buildCards, activeChain.title]);

  useEffect(() => {
    restart();
  }, [restart]);

  const isCompleted = placedIds.length === targetLinks.length;

  const handlePickCard = (card) => {
    if (isCompleted) return;
    const expected = targetLinks[placedIds.length];

    if (card.id === expected.id) {
      const next = [...placedIds, card.id];
      setPlacedIds(next);
      setFeedback(card.explain);
      setFeedbackTone('success');

      if (next.length === targetLinks.length && onComplete) {
        onComplete(game.id);
      }
    } else {
      setFeedback(
        `Try again! Hint: ${
          placedIds.length === 0
            ? 'Almost every food chain starts with bright energy from the sky!'
            : `Who uses energy from ${targetLinks[placedIds.length - 1].title}?`
        }`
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
      progressTotal={targetLinks.length}
      progressLabel={`${placedIds.length}/${targetLinks.length} chain links`}
      scoreLabel={activeChain.title}
      feedback={feedback}
      feedbackTone={feedbackTone}
      isCompleted={isCompleted}
      completionMessage={`Awesome! You built the complete ${activeChain.title}!`}
    >
      {/* Biome Chain Switcher */}
      <div className="flex flex-wrap gap-2 mb-4">
        {FOOD_CHAINS.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setChainIdx(idx)}
            className={`min-h-[48px] px-5 py-2.5 rounded-full text-[16px] font-extrabold border-2 transition-all ${
              chainIdx === idx
                ? 'bg-[#FF9A3C] text-[#1E3A34] border-[#1E3A34]'
                : 'bg-[#FFF3E4] text-[#A85000] border-[#FFC88A]'
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>

      {/* Food Chain Sequence Board */}
      <div className="bg-gradient-to-r from-[#FFF9DE] via-[#E9F9EE] to-[#FFF3E4] border-2 border-[#FFC88A] rounded-3xl p-4 sm:p-6 mb-5">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {targetLinks.map((link, idx) => {
            const filled = idx < placedIds.length;
            return (
              <React.Fragment key={link.id}>
                <motion.div
                  initial={false}
                  animate={filled ? { scale: [0.95, 1] } : undefined}
                  className={`w-24 sm:w-28 h-28 rounded-2xl border-2 p-2.5 flex flex-col items-center justify-center text-center ${
                    filled
                      ? 'bg-white border-[#38B86D] shadow-md'
                      : idx === placedIds.length
                      ? 'bg-white/85 border-dashed border-[#FF9A3C]'
                      : 'bg-white/50 border-dashed border-[#DCECE4]'
                  }`}
                >
                  {filled ? (
                    <>
                      <span className="text-3xl mb-1" aria-hidden="true">
                        {link.emoji}
                      </span>
                      <span className="text-xs font-extrabold text-[#1E3A34]">{link.title}</span>
                    </>
                  ) : (
                    <span className="text-xs font-extrabold text-[#8EA69F]">Link {idx + 1}</span>
                  )}
                </motion.div>

                {idx < targetLinks.length - 1 && (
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
          <div className="mt-4 bg-white/90 rounded-2xl p-4 border border-[#FFC88A] space-y-1">
            {targetLinks.map((l) => (
              <p key={l.id} className="text-xs sm:text-sm font-bold text-[#1E3A34]">
                {l.emoji} <strong>{l.title}:</strong> {l.explain}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Shuffled Cards */}
      {!isCompleted && (
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F] mb-2.5">
            Tap the next part of the food chain:
          </p>
          <div className="flex flex-wrap gap-3">
            {cards
              .filter((c) => !placedIds.includes(c.id))
              .map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handlePickCard(card)}
                  className="px-4 py-3 rounded-2xl bg-white border-2 border-[#FFC88A] hover:bg-[#FFF9DE] font-extrabold text-sm sm:text-base text-[#1E3A34] flex items-center gap-2 shadow-sm transition-transform hover:scale-105"
                >
                  <span className="text-2xl" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <span>{card.title}</span>
                </button>
              ))}
          </div>
        </div>
      )}
    </GameShell>
  );
}
