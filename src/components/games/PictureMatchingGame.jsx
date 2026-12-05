import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import GameShell from './GameShell';
import { MATCHING_ROUNDS } from '../../data/gamesCatalog';
import { shuffleAvoidingOrder } from '../../utils/gameUtils';

function buildShuffledDeck(roundIdx, pairCount, prevOrderUids) {
  const round = MATCHING_ROUNDS[roundIdx % MATCHING_ROUNDS.length];
  const chosenPairs = round.pairs.slice(0, pairCount);
  const rawCards = [];
  chosenPairs.forEach((pair) => {
    rawCards.push({
      uid: `${roundIdx}-${pair.pairId}-a`,
      pairId: pair.pairId,
      emoji: pair.a.emoji,
      label: pair.a.label,
    });
    rawCards.push({
      uid: `${roundIdx}-${pair.pairId}-b`,
      pairId: pair.pairId,
      emoji: pair.b.emoji,
      label: pair.b.label,
    });
  });

  return {
    theme: round.theme,
    cards: shuffleAvoidingOrder(rawCards, prevOrderUids, (c) => c.uid),
  };
}

export default function PictureMatchingGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const pairCount = ageStage === 'early' ? 4 : 6;
  const roundRef = useRef(0);
  const prevOrderRef = useRef([]);
  const timeoutRef = useRef(null);

  const [deckState, setDeckState] = useState(() => {
    const initial = buildShuffledDeck(0, pairCount, []);
    prevOrderRef.current = initial.cards.map((c) => c.uid);
    return initial;
  });
  const [flippedUids, setFlippedUids] = useState([]);
  const [matchedPairIds, setMatchedPairIds] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [feedback, setFeedback] = useState('Tap any two cards to start matching!');
  const [feedbackTone, setFeedbackTone] = useState('info');

  const resetGame = useCallback(
    (advanceTheme = true) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (advanceTheme) {
        roundRef.current = (roundRef.current + 1) % MATCHING_ROUNDS.length;
      }
      const nextDeck = buildShuffledDeck(roundRef.current, pairCount, prevOrderRef.current);
      prevOrderRef.current = nextDeck.cards.map((c) => c.uid);
      setDeckState(nextDeck);
      setFlippedUids([]);
      setMatchedPairIds([]);
      setAttempts(0);
      setIsChecking(false);
      setFeedback(`New shuffled board (${nextDeck.theme})! Tap two cards to find a match.`);
      setFeedbackTone('info');
    },
    [pairCount]
  );

  // Re-deal cleanly when age difficulty changes
  useEffect(() => {
    resetGame(false);
  }, [pairCount, resetGame]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCardClick = (card) => {
    if (isChecking) return;
    if (matchedPairIds.includes(card.pairId)) return;
    if (flippedUids.includes(card.uid)) return;
    if (flippedUids.length >= 2) return;

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setAttempts((a) => a + 1);
      setIsChecking(true);

      const firstCard = deckState.cards.find((c) => c.uid === nextFlipped[0]);
      const secondCard = card;

      if (firstCard && firstCard.pairId === secondCard.pairId) {
        timeoutRef.current = setTimeout(() => {
          const nextMatched = [...matchedPairIds, secondCard.pairId];
          setMatchedPairIds(nextMatched);
          setFlippedUids([]);
          setIsChecking(false);
          setFeedback(`Great job! You matched ${firstCard.label} + ${secondCard.label}!`);
          setFeedbackTone('success');

          if (nextMatched.length === pairCount && onComplete) {
            onComplete(game.id);
          }
        }, 380);
      } else {
        setFeedback('Good try! Look closely and try another pair.');
        setFeedbackTone('warn');
        timeoutRef.current = setTimeout(() => {
          setFlippedUids([]);
          setIsChecking(false);
        }, 850);
      }
    }
  };

  const isCompleted = matchedPairIds.length === pairCount;

  return (
    <GameShell
      game={game}
      ageStage={ageStage}
      onChangeAgeStage={onChangeAgeStage}
      onBack={onBack}
      onRestart={() => resetGame(true)}
      onSurpriseMe={onSurpriseMe}
      progressCurrent={matchedPairIds.length}
      progressTotal={pairCount}
      progressLabel={`${matchedPairIds.length}/${pairCount} pairs found`}
      scoreLabel={`Attempts: ${attempts}`}
      feedback={feedback}
      feedbackTone={feedbackTone}
      isCompleted={isCompleted}
      completionMessage={`Yay! You found all ${pairCount} pairs in ${attempts} tries!`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F]">
          Theme: {deckState.theme}
        </span>
        <span className="text-xs font-bold text-[#4A665F]">
          Cards are Fisher-Yates shuffled every round!
        </span>
      </div>

      <div
        className={`grid gap-3.5 ${
          pairCount === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3 sm:grid-cols-4'
        }`}
      >
        {deckState.cards.map((card) => {
          const isMatched = matchedPairIds.includes(card.pairId);
          const isRevealed = isMatched || flippedUids.includes(card.uid);

          return (
            <motion.button
              key={card.uid}
              type="button"
              whileHover={!isRevealed && !isChecking ? { scale: 1.03 } : undefined}
              whileTap={!isRevealed && !isChecking ? { scale: 0.96 } : undefined}
              onClick={() => handleCardClick(card)}
              disabled={isRevealed || isChecking}
              aria-label={isRevealed ? card.label : 'Hidden matching card'}
              className={`h-28 sm:h-32 rounded-3xl border-2 p-3 flex flex-col items-center justify-center transition-colors duration-200 ${
                isMatched
                  ? 'bg-[#E9F9EE] border-[#38B86D] shadow-sm'
                  : isRevealed
                  ? 'bg-white border-[#59C3F7] shadow-md'
                  : 'bg-gradient-to-br from-[#FFF9DE] to-[#FFF0EC] border-[#FFE47A] hover:border-[#FFC93C] cursor-pointer'
              }`}
            >
              {isRevealed ? (
                <motion.div
                  initial={{ rotateY: 90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-3xl sm:text-4xl mb-1" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-[#1E3A34] text-center leading-tight">
                    {card.label}
                  </span>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center">
                  <span className="text-2xl mb-1" aria-hidden="true">
                    🌿
                  </span>
                  <span className="text-xs font-extrabold text-[#8A4600]">Flip Card</span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </GameShell>
  );
}
