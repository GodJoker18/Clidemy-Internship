import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import GameShell from './GameShell';
import { fisherYatesShuffle } from '../../utils/gameUtils';

const HABITATS = {
  forest: {
    id: 'forest',
    title: 'Leafy Forest',
    emoji: '🌲',
    bg: 'from-[#D8F5E0] via-[#E9F9EE] to-[#C6EBC9]',
    ground: '#7FBF7F',
    goodItems: [
      { id: 'f-oak', label: 'Oak Tree', emoji: '🌳', kind: 'Plant' },
      { id: 'f-owl', label: 'Wise Owl', emoji: '🦉', kind: 'Animal' },
      { id: 'f-mushroom', label: 'Forest Mushrooms', emoji: '🍄', kind: 'Nature' },
      { id: 'f-deer', label: 'Gentle Deer', emoji: '🦌', kind: 'Animal' },
    ],
    wrongItems: [
      { id: 'w-whale', label: 'Blue Whale', emoji: '🐳', reason: 'Whales need deep salty ocean water, not dry forest trees!' },
      { id: 'w-coral', label: 'Coral Reef', emoji: '🪸', reason: 'Coral reefs grow underwater in warm oceans!' },
    ],
  },
  ocean: {
    id: 'ocean',
    title: 'Sparkling Ocean',
    emoji: '🌊',
    bg: 'from-[#BCEBFF] via-[#7AD5F5] to-[#46B5E3]',
    ground: '#F5DFAA',
    goodItems: [
      { id: 'o-turtle', label: 'Sea Turtle', emoji: '🐢', kind: 'Animal' },
      { id: 'o-coral', label: 'Coral Reef', emoji: '🪸', kind: 'Nature' },
      { id: 'o-fish', label: 'Clownfish', emoji: '🐠', kind: 'Animal' },
      { id: 'o-seaweed', label: 'Green Kelp', emoji: '🌿', kind: 'Plant' },
    ],
    wrongItems: [
      { id: 'w-squirrel', label: 'Acorn Squirrel', emoji: '🐿️', reason: 'Squirrels climb leafy forest trees, not underwater!' },
      { id: 'w-cactus', label: 'Desert Cactus', emoji: '🌵', reason: 'Cactuses love dry sunny deserts, not deep ocean waves!' },
    ],
  },
  jungle: {
    id: 'jungle',
    title: 'Rainy Jungle',
    emoji: '🌴',
    bg: 'from-[#E0F9D8] via-[#BBEFC3] to-[#98E2AE]',
    ground: '#59A66A',
    goodItems: [
      { id: 'j-parrot', label: 'Bright Parrot', emoji: '🦜', kind: 'Animal' },
      { id: 'j-palm', label: 'Tall Palm Tree', emoji: '🌴', kind: 'Plant' },
      { id: 'j-monkey', label: 'Playful Monkey', emoji: '🐒', kind: 'Animal' },
      { id: 'j-rain', label: 'Warm Rain', emoji: '🌧️', kind: 'Nature' },
    ],
    wrongItems: [
      { id: 'w-penguin', label: 'Snow Penguin', emoji: '🐧', reason: 'Penguins love icy cold waters, not warm humid jungles!' },
      { id: 'w-whale2', label: 'Ocean Whale', emoji: '🐳', reason: 'Whales live out in wide blue oceans!' },
    ],
  },
};

export default function BuildHabitatGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const targetCount = ageStage === 'early' ? 3 : 4;
  const [habitatKey, setHabitatKey] = useState('forest');
  const [tray, setTray] = useState([]);
  const [placedItems, setPlacedItems] = useState([]);
  const [feedback, setFeedback] = useState(
    'Pick a habitat environment, then choose matching animals, plants, and nature elements!'
  );
  const [feedbackTone, setFeedbackTone] = useState('info');

  const habitat = HABITATS[habitatKey];

  const setupHabitat = useCallback(
    (key) => {
      const hab = HABITATS[key];
      const needed = hab.goodItems.slice(0, targetCount);
      const decoys = ageStage === 'early' ? hab.wrongItems.slice(0, 1) : hab.wrongItems;
      setTray(fisherYatesShuffle([...needed, ...decoys]));
      setPlacedItems([]);
      setFeedback(`Let’s build a happy ${hab.title}! Pick ${targetCount} things that belong here.`);
      setFeedbackTone('info');
    },
    [targetCount, ageStage]
  );

  useEffect(() => {
    setupHabitat(habitatKey);
  }, [habitatKey, setupHabitat]);

  const isCompleted = placedItems.length === targetCount;

  const handlePickItem = (item) => {
    if (isCompleted) return;
    if (placedItems.some((p) => p.id === item.id)) return;

    const isGood = habitat.goodItems.slice(0, targetCount).some((g) => g.id === item.id);
    if (isGood) {
      const nextPlaced = [...placedItems, item];
      setPlacedItems(nextPlaced);
      setFeedback(`Awesome! ${item.label} loves living in the ${habitat.title}!`);
      setFeedbackTone('success');

      if (nextPlaced.length === targetCount && onComplete) {
        onComplete(game.id);
      }
    } else {
      setFeedback(`Hmm, ${item.reason}`);
      setFeedbackTone('warn');
    }
  };

  return (
    <GameShell
      game={game}
      ageStage={ageStage}
      onChangeAgeStage={onChangeAgeStage}
      onBack={onBack}
      onRestart={() => setupHabitat(habitatKey)}
      onSurpriseMe={onSurpriseMe}
      progressCurrent={placedItems.length}
      progressTotal={targetCount}
      progressLabel={`${placedItems.length}/${targetCount} added to ${habitat.title}`}
      scoreLabel={habitat.title}
      feedback={feedback}
      feedbackTone={feedbackTone}
      isCompleted={isCompleted}
      completionMessage={`Hooray! You built a healthy, balanced ${habitat.title} ecosystem!`}
    >
      {/* Environment Selector */}
      <div className="flex flex-wrap gap-2.5 mb-4" role="group" aria-label="Choose environment">
        {Object.values(HABITATS).map((hab) => (
          <button
            key={hab.id}
            type="button"
            onClick={() => setHabitatKey(hab.id)}
            className={`min-h-[48px] px-5 py-2.5 rounded-full text-[16px] font-extrabold border-2 inline-flex items-center gap-2 transition-all ${
              habitatKey === hab.id
                ? 'bg-[#38B86D] text-white border-[#38B86D] shadow-sm'
                : 'bg-white text-[#1E3A34] border-[#DCECE4] hover:bg-[#E9F9EE]'
            }`}
          >
            <span aria-hidden="true">{hab.emoji}</span>
            <span>{hab.title}</span>
          </button>
        ))}
      </div>

      {/* Live Habitat Canvas */}
      <div
        className={`relative rounded-3xl border-2 border-[#9CE5B4] bg-gradient-to-b ${habitat.bg} h-52 sm:h-60 overflow-hidden mb-5 p-4 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-white/90 text-xs font-extrabold text-[#1E3A34] shadow-sm">
            {habitat.emoji} {habitat.title} Scene
          </span>
          {placedItems.length === 0 && (
            <span className="text-xs font-bold text-[#1E3A34]/80 bg-white/80 px-3 py-1 rounded-full">
              Empty habitat—add wildlife &amp; plants below!
            </span>
          )}
        </div>

        {/* Placed Habitat Items */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 my-auto">
          {placedItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ scale: 0, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white/90 border-2 border-white rounded-2xl px-4 py-2.5 shadow-md flex flex-col items-center"
            >
              <span className="text-4xl" aria-hidden="true">
                {item.emoji}
              </span>
              <span className="text-xs font-extrabold text-[#1E3A34] mt-1">{item.label}</span>
            </motion.div>
          ))}
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-12 rounded-t-[45%]"
          style={{ backgroundColor: habitat.ground }}
          aria-hidden="true"
        />
      </div>

      {/* Mixed Card Tray */}
      {!isCompleted && (
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F] mb-2.5">
            Tap items that belong in {habitat.title}:
          </p>
          <div className="flex flex-wrap gap-3">
            {tray
              .filter((t) => !placedItems.some((p) => p.id === t.id))
              .map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePickItem(item)}
                  className="px-4 py-3 rounded-2xl bg-white border-2 border-[#DCECE4] hover:border-[#38B86D] hover:bg-[#E9F9EE] font-extrabold text-sm sm:text-base text-[#1E3A34] flex items-center gap-2 shadow-sm transition-transform hover:scale-105"
                >
                  <span className="text-2xl" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
          </div>
        </div>
      )}
    </GameShell>
  );
}
