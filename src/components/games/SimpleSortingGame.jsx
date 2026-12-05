import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import GameShell from './GameShell';
import { shuffleAvoidingOrder } from '../../utils/gameUtils';

const ALL_HABITS = [
  { id: 'plant-trees', emoji: '🌳', text: 'Planting trees and watering garden sprouts', category: 'helper', why: 'Trees clean our air and give shade and homes to birds!' },
  { id: 'waste-water', emoji: '🚰', text: 'Leaving the water tap running while brushing', category: 'care', why: 'Turning off the tap saves fresh clean water for people and plants!' },
  { id: 'turn-off-lights', emoji: '💡', text: 'Switching off lights when leaving a room', category: 'helper', why: 'Saving electricity saves energy and keeps Solar City smiling!' },
  { id: 'litter-grass', emoji: '🍬', text: 'Dropping snack wrappers on park grass', category: 'care', why: 'Wrappers belong in a bin so animals do not mistake them for food!' },
  { id: 'bike-ev', emoji: '🚲', text: 'Riding a bicycle or electric school bus', category: 'helper', why: 'Clean rides keep neighborhood skies blue and fresh!' },
  { id: 'compost', emoji: '🍌', text: 'Putting fruit peels into a compost bin', category: 'helper', why: 'Microbes turn compost scraps into rich soil food!' },
  { id: 'plastic-river', emoji: '🧴', text: 'Leaving plastic bottles near a river or beach', category: 'care', why: 'Rivers flow to the sea where sea turtles live—always bin or recycle!' },
  { id: 'fridge-open', emoji: '❄️', text: 'Leaving the refrigerator door standing wide open', category: 'care', why: 'Closing the fridge door saves energy and keeps food fresh!' },
];

export default function SimpleSortingGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const itemCount = ageStage === 'early' ? 4 : 8;
  const prevOrderRef = useRef([]);

  const buildDeck = useCallback(() => {
    const subset = ALL_HABITS.slice(0, itemCount);
    const shuffled = shuffleAvoidingOrder(subset, prevOrderRef.current, (h) => h.id);
    prevOrderRef.current = shuffled.map((h) => h.id);
    return shuffled;
  }, [itemCount]);

  const [habits, setHabits] = useState(() => buildDeck());
  const [sortedMap, setSortedMap] = useState({});
  const [activeHabitId, setActiveHabitId] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('Pick a habit card, then tap Earth Helper or Needs Care!');
  const [feedbackTone, setFeedbackTone] = useState('info');

  const restart = useCallback(() => {
    const next = buildDeck();
    setHabits(next);
    setSortedMap({});
    setActiveHabitId(next[0]?.id || null);
    setAttempts(0);
    setFeedback('New shuffled habits! Is each one an Earth Helper or Needs Care?');
    setFeedbackTone('info');
  }, [buildDeck]);

  useEffect(() => {
    restart();
  }, [restart]);

  const remaining = habits.filter((h) => !sortedMap[h.id]);
  const activeHabit = remaining.find((h) => h.id === activeHabitId) || remaining[0] || null;
  const solvedCount = Object.keys(sortedMap).length;
  const isCompleted = solvedCount === habits.length && habits.length > 0;

  const sortHabit = (habit, targetCategory) => {
    if (!habit || isCompleted) return;
    setAttempts((a) => a + 1);

    if (habit.category === targetCategory) {
      const nextMap = { ...sortedMap, [habit.id]: targetCategory };
      setSortedMap(nextMap);
      const nextRemaining = habits.filter((h) => !nextMap[h.id]);
      setActiveHabitId(nextRemaining[0]?.id || null);
      setFeedback(`Spot on! ${habit.why}`);
      setFeedbackTone('success');

      if (nextRemaining.length === 0 && onComplete) {
        onComplete(game.id);
      }
    } else {
      setFeedback(`Hmm, think again! Does "${habit.text}" help Earth or need our care?`);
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
      progressCurrent={solvedCount}
      progressTotal={habits.length}
      progressLabel={`${solvedCount}/${habits.length} habits sorted`}
      scoreLabel={`Tries: ${attempts}`}
      feedback={feedback}
      feedbackTone={feedbackTone}
      isCompleted={isCompleted}
      completionMessage="Great job! You know how to be an everyday Earth Helper!"
    >
      {!isCompleted && activeHabit && (
        <div className="mb-5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F] mb-2">
            Current Habit Card ({remaining.length} left)
          </p>
          <motion.div
            key={activeHabit.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-[#FFF9DE] to-[#FFF3E4] border-2 border-[#FFC88A] rounded-3xl p-5 flex items-center gap-4 shadow-sm"
          >
            <span className="text-4xl sm:text-5xl shrink-0" aria-hidden="true">
              {activeHabit.emoji}
            </span>
            <p className="font-display text-xl sm:text-2xl font-bold text-[#1E3A34]">
              {activeHabit.text}
            </p>
          </motion.div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <button
          type="button"
          disabled={isCompleted}
          onClick={() => activeHabit && sortHabit(activeHabit, 'helper')}
          className="p-5 rounded-3xl bg-[#E9F9EE] border-2 border-[#38B86D] hover:scale-[1.02] transition-transform text-left"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-display text-2xl font-bold text-[#1E6F4E]">😊 Earth Helper</span>
            <span className="px-2.5 py-0.5 rounded-full bg-white text-xs font-extrabold text-[#1E6F4E]">
              {habits.filter((h) => sortedMap[h.id] === 'helper').length}
            </span>
          </div>
          <p className="text-sm font-bold text-[#3E5B54]">
            Kind actions that keep plants, animals, air, and water happy!
          </p>
        </button>

        <button
          type="button"
          disabled={isCompleted}
          onClick={() => activeHabit && sortHabit(activeHabit, 'care')}
          className="p-5 rounded-3xl bg-[#FFF0EC] border-2 border-[#FF7E67] hover:scale-[1.02] transition-transform text-left"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-display text-2xl font-bold text-[#B93822]">🛠️ Needs Care</span>
            <span className="px-2.5 py-0.5 rounded-full bg-white text-xs font-extrabold text-[#B93822]">
              {habits.filter((h) => sortedMap[h.id] === 'care').length}
            </span>
          </div>
          <p className="text-sm font-bold text-[#3E5B54]">
            Wasteful or messy habits we can gently fix together!
          </p>
        </button>
      </div>
    </GameShell>
  );
}
