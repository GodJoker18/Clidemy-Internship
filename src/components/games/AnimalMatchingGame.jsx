import React, { useState, useEffect, useCallback, useRef } from 'react';
import GameShell from './GameShell';
import { shuffleAvoidingOrder } from '../../utils/gameUtils';

const ALL_ANIMAL_PAIRS = [
  { id: 'fish', animal: '🐠 Reef Fish', home: 'Blue Ocean Reef', fact: 'Coral reefs give colorful fish cozy shelter and food!' },
  { id: 'bird', animal: '🐦 Songbird', home: 'Twig Tree Nest', fact: 'Birds weave soft twigs and leaves into safe nests high in trees!' },
  { id: 'rabbit', animal: '🐰 Fluffy Rabbit', home: 'Cozy Meadow Burrow', fact: 'Rabbits dig warm underground burrows to rest safely!' },
  { id: 'frog', animal: '🐸 Green Frog', home: 'Sunny Lily Pond', fact: 'Frogs love clean ponds where they hop on lily pads!' },
  { id: 'bee', animal: '🐝 Honeybee', home: 'Wildflower Hive', fact: 'Bees carry sweet nectar back to their hive and pollinate flowers!' },
  { id: 'bear', animal: '🐻 Woodland Bear', home: 'Quiet Forest Cave', fact: 'Forest caves keep woodland bears snug and sheltered!' },
];

export default function AnimalMatchingGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const pairCount = ageStage === 'early' ? 4 : 6;
  const prevAnimalOrderRef = useRef([]);

  const buildColumns = useCallback(() => {
    const subset = ALL_ANIMAL_PAIRS.slice(0, pairCount);
    const animals = shuffleAvoidingOrder(subset, prevAnimalOrderRef.current, (p) => p.id);
    const homes = shuffleAvoidingOrder(subset, animals.map((a) => a.id), (p) => p.id);
    prevAnimalOrderRef.current = animals.map((a) => a.id);
    return { animals, homes };
  }, [pairCount]);

  const [columns, setColumns] = useState(() => buildColumns());
  const [selectedAnimalId, setSelectedAnimalId] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('Tap an animal on the left, then tap its cozy home!');
  const [feedbackTone, setFeedbackTone] = useState('info');

  const restart = useCallback(() => {
    setColumns(buildColumns());
    setSelectedAnimalId(null);
    setMatchedIds([]);
    setAttempts(0);
    setFeedback('Fresh shuffled animals & homes! Tap an animal first.');
    setFeedbackTone('info');
  }, [buildColumns]);

  useEffect(() => {
    restart();
  }, [restart]);

  const isCompleted = matchedIds.length === pairCount;

  const handleHomeClick = (homeItem) => {
    if (isCompleted || matchedIds.includes(homeItem.id)) return;
    if (!selectedAnimalId) {
      setFeedback('First tap an animal friend on the left!');
      setFeedbackTone('warn');
      return;
    }

    setAttempts((a) => a + 1);
    if (selectedAnimalId === homeItem.id) {
      const nextMatched = [...matchedIds, homeItem.id];
      setMatchedIds(nextMatched);
      setSelectedAnimalId(null);
      setFeedback(`Yay! ${homeItem.fact}`);
      setFeedbackTone('success');

      if (nextMatched.length === pairCount && onComplete) {
        onComplete(game.id);
      }
    } else {
      setFeedback('Not quite! Think about where that animal loves to sleep or swim.');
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
      progressCurrent={matchedIds.length}
      progressTotal={pairCount}
      progressLabel={`${matchedIds.length}/${pairCount} homes matched`}
      scoreLabel={`Tries: ${attempts}`}
      feedback={feedback}
      feedbackTone={feedbackTone}
      isCompleted={isCompleted}
      completionMessage="Wonderful! Every animal friend is safe in its happy habitat!"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        {/* Animals Column */}
        <div className="space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#B93822]">
            1. Pick an Animal
          </p>
          {columns.animals.map((item) => {
            const done = matchedIds.includes(item.id);
            const active = selectedAnimalId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={done}
                onClick={() => {
                  setSelectedAnimalId(item.id);
                  setFeedback(`Now tap where ${item.animal} lives!`);
                  setFeedbackTone('info');
                }}
                className={`w-full p-4 rounded-2xl border-2 text-left font-extrabold text-base transition-all flex items-center justify-between ${
                  done
                    ? 'bg-[#E9F9EE] border-[#38B86D] text-[#1E6F4E]'
                    : active
                    ? 'bg-[#FFF9DE] border-[#FF9A3C] text-[#1E3A34] scale-[1.02] shadow-md'
                    : 'bg-white border-[#FFB5A7] hover:bg-[#FFF0EC] text-[#1E3A34]'
                }`}
              >
                <span>{item.animal}</span>
                {done && <span className="text-xs px-2.5 py-0.5 rounded-full bg-white">Home! ✓</span>}
              </button>
            );
          })}
        </div>

        {/* Homes Column */}
        <div className="space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#0E5A8A]">
            2. Tap Its Home
          </p>
          {columns.homes.map((item) => {
            const done = matchedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                disabled={done}
                onClick={() => handleHomeClick(item)}
                className={`w-full p-4 rounded-2xl border-2 text-left font-extrabold text-base transition-all flex items-center justify-between ${
                  done
                    ? 'bg-[#E9F9EE] border-[#38B86D] text-[#1E6F4E]'
                    : 'bg-[#E6F6FF] border-[#AEE2FF] hover:bg-[#CBEFFF] text-[#1E3A34]'
                }`}
              >
                <span>🏡 {item.home}</span>
                {done && <span className="text-xs px-2.5 py-0.5 rounded-full bg-white">Matched ✓</span>}
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
