import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import GameShell from './GameShell';
import { RECYCLING_BINS, RECYCLING_ITEMS } from '../../data/gamesCatalog';
import { shuffleAvoidingOrder } from '../../utils/gameUtils';

export default function RecyclingChallengeGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const itemCount = ageStage === 'early' ? 6 : 8;
  const prevOrderRef = useRef([]);

  const buildItems = useCallback(() => {
    const subset = RECYCLING_ITEMS.slice(0, itemCount);
    const shuffled = shuffleAvoidingOrder(subset, prevOrderRef.current, (i) => i.id);
    prevOrderRef.current = shuffled.map((i) => i.id);
    return shuffled;
  }, [itemCount]);

  const [queue, setQueue] = useState(() => buildItems());
  const [sortedIds, setSortedIds] = useState([]);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [dragOverBin, setDragOverBin] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState(
    'Tap an item (or drag it!) and place it into Paper, Plastic, Glass, or Organic.'
  );
  const [feedbackTone, setFeedbackTone] = useState('info');

  const restart = useCallback(() => {
    const nextQueue = buildItems();
    setQueue(nextQueue);
    setSortedIds([]);
    setSelectedItemId(nextQueue[0]?.id || null);
    setDragOverBin(null);
    setAttempts(0);
    setFeedback('New shuffled items ready! Tap or drag each item into its bin.');
    setFeedbackTone('info');
  }, [buildItems]);

  useEffect(() => {
    restart();
  }, [restart]);

  const remainingItems = queue.filter((item) => !sortedIds.includes(item.id));
  const activeItem =
    remainingItems.find((i) => i.id === selectedItemId) || remainingItems[0] || null;
  const isCompleted = remainingItems.length === 0 && queue.length > 0;

  const trySortItem = (item, binId) => {
    if (!item || isCompleted) return;
    setAttempts((a) => a + 1);

    if (item.bin === binId) {
      const nextSorted = [...sortedIds, item.id];
      setSortedIds(nextSorted);
      const nextRemaining = queue.filter((q) => !nextSorted.includes(q.id));
      setSelectedItemId(nextRemaining[0]?.id || null);
      setFeedback(`Awesome! ${item.name} goes right into ${binId.toUpperCase()}! ${item.hint}`);
      setFeedbackTone('success');

      if (nextRemaining.length === 0 && onComplete) {
        onComplete(game.id);
      }
    } else {
      setFeedback(`Not quite! Hint: ${item.hint}`);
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
      progressCurrent={sortedIds.length}
      progressTotal={queue.length}
      progressLabel={`${sortedIds.length}/${queue.length} items sorted`}
      scoreLabel={`Tries: ${attempts}`}
      feedback={feedback}
      feedbackTone={feedbackTone}
      isCompleted={isCompleted}
      completionMessage="Yay! Every item is sorted into the right recycling bin!"
    >
      {/* Active Item Queue / Drag Cards */}
      {!isCompleted && (
        <div className="mb-5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F] mb-2.5">
            Step 1: Pick or drag an item ({remainingItems.length} left)
          </p>
          <div className="flex flex-wrap gap-3">
            {remainingItems.map((item) => {
              const isSelected = activeItem?.id === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', item.id);
                    setSelectedItemId(item.id);
                  }}
                  onClick={() => setSelectedItemId(item.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className={`px-4 py-3 rounded-2xl border-2 flex items-center gap-2.5 font-extrabold text-sm sm:text-base transition-all cursor-grab active:cursor-grabbing ${
                    isSelected
                      ? 'bg-[#FFF9DE] border-[#FF9A3C] text-[#1E3A34] shadow-md scale-[1.03]'
                      : 'bg-white border-[#DCECE4] text-[#1E3A34] hover:border-[#59C3F7]'
                  }`}
                >
                  <span className="text-2xl" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <span>{item.name}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      )}

      {/* 4 Recycling Bins */}
      <div>
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F] mb-2.5">
          Step 2: Tap or drop onto the matching bin
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {RECYCLING_BINS.map((bin) => {
            const isDragHover = dragOverBin === bin.id;
            const binCount = queue.filter(
              (q) => sortedIds.includes(q.id) && q.bin === bin.id
            ).length;

            return (
              <button
                key={bin.id}
                type="button"
                onClick={() => activeItem && trySortItem(activeItem, bin.id)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverBin(bin.id);
                }}
                onDragLeave={() => setDragOverBin(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOverBin(null);
                  const rawDroppedId = e.dataTransfer.getData('text/plain');
                  if (typeof rawDroppedId !== 'string' || rawDroppedId.length > 40) return;
                  const droppedItem = remainingItems.find((i) => i.id === rawDroppedId);
                  if (droppedItem) trySortItem(droppedItem, bin.id);
                }}
                className={`p-4 sm:p-5 rounded-3xl border-2 text-center transition-all ${bin.bg} ${
                  bin.border
                } ${
                  isDragHover ? 'scale-105 ring-4 ring-[#FFC93C]' : 'hover:scale-[1.02]'
                }`}
              >
                <span className="text-4xl block mb-1.5" aria-hidden="true">
                  {bin.emoji}
                </span>
                <span className={`font-display text-xl font-bold block ${bin.text}`}>
                  {bin.label}
                </span>
                <span className="text-xs font-bold text-[#3E5B54] block mt-1">{bin.desc}</span>
                <span className="mt-2.5 inline-block px-2.5 py-0.5 rounded-full bg-white text-xs font-extrabold text-[#1E3A34]">
                  {binCount} sorted
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
