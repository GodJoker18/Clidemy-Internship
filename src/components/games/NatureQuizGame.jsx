import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ArrowRight } from 'lucide-react';
import GameShell from './GameShell';
import { QUIZ_BANK } from '../../data/gamesCatalog';
import { fisherYatesShuffle, shuffleAvoidingOrder } from '../../utils/gameUtils';

function prepareQuiz(ageStage, prevIds) {
  const bank = ageStage === 'early' ? QUIZ_BANK.early : QUIZ_BANK.primary;
  const shuffledQs = shuffleAvoidingOrder(bank, prevIds, (q) => q.id);
  return shuffledQs.map((q) => ({
    ...q,
    options: fisherYatesShuffle(q.options),
  }));
}

export default function NatureQuizGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const prevIdsRef = useRef([]);
  const [questions, setQuestions] = useState(() => {
    const qs = prepareQuiz(ageStage, []);
    prevIdsRef.current = qs.map((q) => q.id);
    return qs;
  });
  const [step, setStep] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [feedback, setFeedback] = useState('Pick the best answer for each question!');
  const [feedbackTone, setFeedbackTone] = useState('info');

  const restartQuiz = useCallback(() => {
    const nextQs = prepareQuiz(ageStage, prevIdsRef.current);
    prevIdsRef.current = nextQs.map((q) => q.id);
    setQuestions(nextQs);
    setStep(0);
    setSelectedOptionId(null);
    setCorrectCount(0);
    setAnsweredCorrectly(false);
    setShowHint(false);
    setIsCompleted(false);
    setFeedback('Fresh shuffled questions ready! Have fun!');
    setFeedbackTone('info');
  }, [ageStage]);

  useEffect(() => {
    restartQuiz();
  }, [restartQuiz]);

  const current = questions[step] || questions[0];

  const handleSelectOption = (opt) => {
    if (answeredCorrectly || isCompleted) return;
    setSelectedOptionId(opt.id);

    if (opt.isCorrect) {
      setAnsweredCorrectly(true);
      setCorrectCount((c) => c + 1);
      setFeedback(current.fact);
      setFeedbackTone('success');
    } else {
      setFeedback('Almost! Peek at the hint or tap another answer.');
      setFeedbackTone('warn');
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      setIsCompleted(true);
      if (onComplete) onComplete(game.id);
      return;
    }
    setStep((s) => s + 1);
    setSelectedOptionId(null);
    setAnsweredCorrectly(false);
    setShowHint(false);
    setFeedback('Here is your next nature question!');
    setFeedbackTone('info');
  };

  return (
    <GameShell
      game={game}
      ageStage={ageStage}
      onChangeAgeStage={onChangeAgeStage}
      onBack={onBack}
      onRestart={restartQuiz}
      onSurpriseMe={onSurpriseMe}
      progressCurrent={isCompleted ? questions.length : step + (answeredCorrectly ? 1 : 0)}
      progressTotal={questions.length}
      progressLabel={`Question ${Math.min(step + 1, questions.length)} of ${questions.length}`}
      scoreLabel={`Stars: ${correctCount}`}
      feedback={feedback}
      feedbackTone={feedbackTone}
      isCompleted={isCompleted}
      completionMessage={`Amazing! You answered all ${questions.length} nature questions!`}
    >
      <div className="bg-[#F7FCF9] border-2 border-[#DCECE4] rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="px-3 py-1 rounded-full bg-[#E9F9EE] text-[#1E6F4E] text-xs font-extrabold">
            Question {step + 1}
          </span>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="min-h-[48px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF9DE] border border-[#FFE47A] text-[#8A4600] text-[15px] font-extrabold"
          >
            <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
          </button>
        </div>

        <h4 className="font-display text-xl sm:text-2xl font-bold text-[#1E3A34] mb-3">
          {current.q}
        </h4>

        {showHint && (
          <p className="mb-4 text-sm font-bold text-[#8A4600] bg-[#FFF9DE] border border-[#FFE47A] rounded-2xl px-4 py-2.5">
            💡 Hint: {current.hint}
          </p>
        )}

        <div className="grid sm:grid-cols-2 gap-3">
          {current.options.map((opt) => {
            const isPicked = selectedOptionId === opt.id;
            return (
              <motion.button
                key={opt.id}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectOption(opt)}
                className={`text-left px-5 py-4 rounded-2xl border-2 font-bold text-base transition-all ${
                  isPicked
                    ? opt.isCorrect
                      ? 'bg-[#E9F9EE] border-[#38B86D] text-[#1E6F4E] shadow-sm'
                      : 'bg-[#FFF0EC] border-[#FF7E67] text-[#B93822]'
                    : 'bg-white border-[#DCECE4] hover:border-[#38B86D] hover:bg-[#F2FBF5]'
                }`}
              >
                {opt.text}
              </motion.button>
            );
          })}
        </div>

        {answeredCorrectly && !isCompleted && (
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[54px] inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#38B86D] hover:bg-[#2DA45E] text-white font-display font-semibold text-[18px] shadow-pill transition-transform hover:scale-105"
            >
              <span>{step + 1 === questions.length ? 'Finish Quiz' : 'Next Question'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </GameShell>
  );
}
