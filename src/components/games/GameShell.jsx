import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, RotateCcw, Star, Sparkles, Dices, Award } from 'lucide-react';
import { CelebrationBurst } from '../Decorations';

export default function GameShell({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onRestart,
  onSurpriseMe,
  progressCurrent,
  progressTotal,
  progressLabel,
  scoreLabel,
  feedback,
  feedbackTone = 'info',
  isCompleted,
  completionMessage,
  children,
}) {
  const pct = progressTotal > 0 ? Math.min(100, Math.round((progressCurrent / progressTotal) * 100)) : 0;
  const instructions = ageStage === 'early' ? game.instructionsEarly : game.instructionsPrimary;

  const feedbackStyle =
    feedbackTone === 'success'
      ? 'bg-[#E9F9EE] border-[#38B86D] text-[#1E6F4E]'
      : feedbackTone === 'warn'
      ? 'bg-[#FFF3E4] border-[#FF9A3C] text-[#A85000]'
      : 'bg-[#E6F6FF] border-[#59C3F7] text-[#0E5A8A]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white border-2 border-[#DCECE4] rounded-[2.5rem] p-5 sm:p-8 shadow-storybook relative overflow-hidden"
    >
      <CelebrationBurst active={isCompleted} />

      {/* Top Gameplay Action Bar (All >= 48–52px touch targets) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b-2 border-[#F0F7F3]">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[52px] inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#F7FCF9] hover:bg-[#E9F9EE] border-2 border-[#DCECE4] text-[#1E3A34] font-display font-semibold text-[18px] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          <span>Back to Games</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          {/* Age Difficulty Switcher */}
          <div
            className="inline-flex items-center bg-[#FFF9DE] border-2 border-[#FFE47A] rounded-full p-1"
            role="group"
            aria-label="Game difficulty level"
          >
            <button
              type="button"
              onClick={() => onChangeAgeStage('early')}
              className={`min-h-[44px] px-4 py-1.5 rounded-full text-[15px] font-extrabold transition-all ${
                ageStage === 'early'
                  ? 'bg-[#FFC93C] text-[#1E3A34] shadow-sm'
                  : 'text-[#4A665F] hover:text-[#1E3A34]'
              }`}
            >
              Ages 3–5
            </button>
            <button
              type="button"
              onClick={() => onChangeAgeStage('primary')}
              className={`min-h-[44px] px-4 py-1.5 rounded-full text-[15px] font-extrabold transition-all ${
                ageStage === 'primary'
                  ? 'bg-[#1E6F4E] text-white shadow-sm'
                  : 'text-[#4A665F] hover:text-[#1E3A34]'
              }`}
            >
              Ages 6–8
            </button>
          </div>

          <button
            type="button"
            onClick={onRestart}
            className="min-h-[52px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF3E4] hover:bg-[#FFE3BE] border-2 border-[#FFC88A] text-[#A85000] text-[17px] font-display font-semibold transition-colors"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>Restart</span>
          </button>

          {onSurpriseMe && (
            <button
              type="button"
              onClick={onSurpriseMe}
              className="min-h-[52px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F3EEFF] hover:bg-[#E5DCFF] border-2 border-[#D2C2FF] text-[#4C2FA0] text-[17px] font-display font-semibold transition-colors"
            >
              <Dices className="w-5 h-5" aria-hidden="true" />
              <span>Surprise Me</span>
            </button>
          )}
        </div>
      </div>

      {/* Game Header + Visible Progress Indicator */}
      <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div
            className={`w-16 h-16 rounded-2xl ${game.cardBg} border-2 ${game.cardBorder} flex items-center justify-center text-4xl shrink-0 shadow-sm`}
            aria-hidden="true"
          >
            {game.emoji}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <h3 className="font-display text-[26px] sm:text-[30px] font-bold text-[#1E3A34]">
                {game.title}
              </h3>
              <span className={`px-3 py-1 rounded-full text-[14px] font-extrabold ${game.badgeBg}`}>
                {game.category}
              </span>
            </div>
            <p className="text-[18px] font-bold text-[#3E5B54]">{instructions}</p>
          </div>
        </div>

        <div className="bg-[#F7FCF9] border-2 border-[#DCECE4] rounded-2xl p-4 min-w-[260px]">
          <div className="flex items-center justify-between gap-3 text-[15px] font-extrabold text-[#1E3A34] mb-2">
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-4 h-4 text-[#FF9A3C] fill-current" aria-hidden="true" />
              {progressLabel || `${progressCurrent}/${progressTotal} done`}
            </span>
            {scoreLabel && <span className="text-[#1E6F4E]">{scoreLabel}</span>}
          </div>
          <div className="w-full h-3.5 rounded-full bg-[#E2EFE8] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#38B86D] to-[#59C3F7]"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>
        </div>
      </div>

      {/* Large Playable Game Area */}
      <div className="mt-2">{children}</div>

      {/* Visual Feedback Banner */}
      {feedback && !isCompleted && (
        <motion.div
          key={feedback}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-6 rounded-2xl border-2 px-5 py-4 flex items-center gap-3 text-[18px] font-extrabold ${feedbackStyle}`}
        >
          <Sparkles className="w-6 h-6 shrink-0" aria-hidden="true" />
          <span>{feedback}</span>
        </motion.div>
      )}

      {/* Big Friendly Completion Banner */}
      {isCompleted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 rounded-3xl bg-gradient-to-r from-[#E9F9EE] via-[#FFF9DE] to-[#E6F6FF] border-2 border-[#38B86D] p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-card"
        >
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-[#FFC93C] text-[#1E3A34] flex items-center justify-center shadow-sm shrink-0">
              <Award className="w-9 h-9" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-[22px] sm:text-[26px] font-bold text-[#1E3A34]">
                {completionMessage || "Amazing! You're a Nature Superstar!"}
              </p>
              <p className="text-[17px] font-bold text-[#3E5B54] mt-0.5">
                You earned a Clidemy Explorer Star!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onRestart}
              className="min-h-[54px] px-7 py-3.5 rounded-full bg-[#1E6F4E] hover:bg-[#17573D] text-white font-display font-semibold text-[18px] shadow-pill transition-transform hover:scale-105"
            >
              Play Again
            </button>
            <button
              type="button"
              onClick={onBack}
              className="min-h-[54px] px-7 py-3.5 rounded-full bg-white hover:bg-[#F3EEFF] text-[#1E3A34] border-2 border-[#DCECE4] font-display font-semibold text-[18px] transition-colors"
            >
              Back to Games
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
