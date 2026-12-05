import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import GameShell from './GameShell';
import { shuffleAvoidingOrder } from '../../utils/gameUtils';

const OCEAN_TRASH_ITEMS = [
  { id: 'bottle', name: 'Plastic Bottle', emoji: '🧴', bin: 'recycle', x: 18, y: 28, tip: 'Plastic bottles can be recycled into new things instead of floating in the sea!' },
  { id: 'can', name: 'Soda Can', emoji: '🥫', bin: 'recycle', x: 52, y: 20, tip: 'Metal cans are 100% recyclable!' },
  { id: 'wrapper', name: 'Snack Wrapper', emoji: '🍬', bin: 'trash', x: 76, y: 38, tip: 'Foil snack wrappers go safely into the trash bin so turtles do not nibble them!' },
  { id: 'bag', name: 'Plastic Bag', emoji: '🛍️', bin: 'recycle', x: 34, y: 55, tip: 'Keeping plastic bags out of water protects jellyfish-eating sea turtles!' },
  { id: 'net', name: 'Tangled Rope', emoji: '🪢', bin: 'trash', x: 65, y: 60, tip: 'Old tangled ropes go to safe trash disposal so fish can swim free!' },
  { id: 'cup', name: 'Plastic Cup', emoji: '🥤', bin: 'recycle', x: 22, y: 68, tip: 'Clean plastic cups go into Recycle!' },
];

export default function OceanCleanupGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const itemCount = ageStage === 'early' ? 4 : 6;
  const prevOrderRef = useRef([]);

  const buildItems = useCallback(() => {
    const subset = OCEAN_TRASH_ITEMS.slice(0, itemCount);
    const shuffled = shuffleAvoidingOrder(subset, prevOrderRef.current, (i) => i.id);
    prevOrderRef.current = shuffled.map((i) => i.id);
    return shuffled;
  }, [itemCount]);

  const [trashItems, setTrashItems] = useState(() => buildItems());
  const [cleanedIds, setCleanedIds] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [feedback, setFeedback] = useState(
    'Tap any floating trash in the ocean, then tap Recycle or Safe Trash below!'
  );
  const [feedbackTone, setFeedbackTone] = useState('info');

  const restart = useCallback(() => {
    const next = buildItems();
    setTrashItems(next);
    setCleanedIds([]);
    setSelectedId(next[0]?.id || null);
    setFeedback('Oh look! Let’s clean up the ocean so turtles and coral reefs shine!');
    setFeedbackTone('info');
  }, [buildItems]);

  useEffect(() => {
    restart();
  }, [restart]);

  const remaining = trashItems.filter((t) => !cleanedIds.includes(t.id));
  const activeItem = remaining.find((t) => t.id === selectedId) || remaining[0] || null;
  const isCompleted = remaining.length === 0 && trashItems.length > 0;
  const cleanRatio = trashItems.length ? cleanedIds.length / trashItems.length : 0;

  const sortTrash = (binType) => {
    if (!activeItem || isCompleted) return;
    if (activeItem.bin === binType) {
      const nextCleaned = [...cleanedIds, activeItem.id];
      setCleanedIds(nextCleaned);
      const nextRemaining = trashItems.filter((t) => !nextCleaned.includes(t.id));
      setSelectedId(nextRemaining[0]?.id || null);
      setFeedback(`Splendid! ${activeItem.tip}`);
      setFeedbackTone('success');

      if (nextRemaining.length === 0 && onComplete) {
        onComplete(game.id);
      }
    } else {
      setFeedback(`Oops! ${activeItem.name} belongs in the other bin—try again!`);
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
      progressCurrent={cleanedIds.length}
      progressTotal={trashItems.length}
      progressLabel={`${cleanedIds.length}/${trashItems.length} waste cleaned`}
      scoreLabel={cleanRatio === 1 ? 'Sparkling Sea!' : `${Math.round(cleanRatio * 100)}% Clean`}
      feedback={feedback}
      feedbackTone={feedbackTone}
      isCompleted={isCompleted}
      completionMessage="Yay! You helped save the ocean! Look how bright and happy the reef is!"
    >
      {/* Animated Underwater Scene */}
      <div
        className="relative rounded-3xl overflow-hidden border-2 border-[#AEE2FF] h-64 sm:h-72 mb-5 transition-colors duration-700"
        style={{
          background:
            cleanRatio === 1
              ? 'linear-gradient(180deg, #87E0FF 0%, #3FC1F0 55%, #1E98C8 100%)'
              : cleanRatio >= 0.5
              ? 'linear-gradient(180deg, #9DD7E8 0%, #5BB5D1 60%, #2D88A8 100%)'
              : 'linear-gradient(180deg, #AECAC8 0%, #7BA7AD 60%, #487780 100%)',
        }}
      >
        {/* Sandy Seafloor + Coral Reef */}
        <div className="absolute inset-x-0 bottom-0 h-14 bg-[#FFE4A3] rounded-t-[40%]" aria-hidden="true" />
        <div className="absolute bottom-3 left-6 text-4xl select-none" aria-hidden="true">
          🪸
        </div>
        <div className="absolute bottom-3 right-8 text-4xl select-none" aria-hidden="true">
          🪸
        </div>

        {/* Happy Swimming Sea Friends (brighter & happier as ocean cleans) */}
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-14 left-12 text-4xl select-none"
          aria-hidden="true"
        >
          🐢
        </motion.div>
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-10 right-12 text-3xl select-none"
          aria-hidden="true"
        >
          🐠
        </motion.div>
        {cleanRatio >= 0.5 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1, x: [0, 14, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            className="absolute bottom-16 right-24 text-3xl select-none"
            aria-hidden="true"
          >
            🐡
          </motion.div>
        )}
        {cleanRatio === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-5 left-1/2 -translate-x-1/2 bg-white/90 px-4 py-1.5 rounded-full text-sm font-extrabold text-[#0E5A8A] shadow-sm"
          >
            ✨ Ocean Reef is Sparkling Clean! 🐳
          </motion.div>
        )}

        {/* Floating Waste Items */}
        {remaining.map((item) => {
          const isSelected = activeItem?.id === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
              className={`min-h-[48px] absolute -translate-x-1/2 -translate-y-1/2 px-3.5 py-2.5 rounded-2xl border-2 flex items-center gap-2 text-[15px] font-extrabold shadow-md transition-all ${
                isSelected
                  ? 'bg-[#FFF9DE] border-[#FF9A3C] text-[#1E3A34] scale-110 z-10'
                  : 'bg-white/95 border-white text-[#1E3A34] hover:scale-105'
              }`}
            >
              <span className="text-xl" aria-hidden="true">
                {item.emoji}
              </span>
              <span className="hidden sm:inline">{item.name}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Waste Indicator + Cleanup Bins */}
      {!isCompleted && activeItem && (
        <p className="text-sm font-extrabold text-[#1E3A34] mb-3 text-center">
          Selected to clean: <span className="text-[#0E5A8A]">{activeItem.emoji} {activeItem.name}</span> — tap a bin below!
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <button
          type="button"
          disabled={isCompleted}
          onClick={() => sortTrash('recycle')}
          className="p-4 sm:p-5 rounded-3xl bg-[#E9F9EE] border-2 border-[#38B86D] hover:scale-[1.02] transition-transform text-center"
        >
          <span className="text-3xl block mb-1" aria-hidden="true">
            ♻️
          </span>
          <span className="font-display text-xl font-bold text-[#1E6F4E]">Recycle Bin</span>
          <span className="block text-xs font-bold text-[#3E5B54] mt-1">
            Clean plastic bottles, cups, bags &amp; metal cans
          </span>
        </button>

        <button
          type="button"
          disabled={isCompleted}
          onClick={() => sortTrash('trash')}
          className="p-4 sm:p-5 rounded-3xl bg-[#FFF3E4] border-2 border-[#FF9A3C] hover:scale-[1.02] transition-transform text-center"
        >
          <span className="text-3xl block mb-1" aria-hidden="true">
            🗑️
          </span>
          <span className="font-display text-xl font-bold text-[#A85000]">Safe Trash Bin</span>
          <span className="block text-xs font-bold text-[#3E5B54] mt-1">
            Snack wrappers &amp; tangled fishing ropes
          </span>
        </button>
      </div>
    </GameShell>
  );
}
