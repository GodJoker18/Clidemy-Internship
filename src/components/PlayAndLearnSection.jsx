import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Puzzle,
  HelpCircle,
  Recycle,
  PawPrint,
  ArrowLeftRight,
  Palette,
  Waves,
  Sprout,
  Sun,
  Trees,
  GitBranch,
  CloudSun,
  Dices,
  Sparkles,
  Play,
  Trophy,
  CheckCircle2,
} from 'lucide-react';
import { GAMES_CATALOG, GAME_CATEGORIES } from '../data/gamesCatalog';
import { pickSurpriseGameId } from '../utils/gameUtils';
import PictureMatchingGame from './games/PictureMatchingGame';
import NatureQuizGame from './games/NatureQuizGame';
import RecyclingChallengeGame from './games/RecyclingChallengeGame';
import AnimalMatchingGame from './games/AnimalMatchingGame';
import SimpleSortingGame from './games/SimpleSortingGame';
import ColourAndDiscoverGame from './games/ColourAndDiscoverGame';
import OceanCleanupGame from './games/OceanCleanupGame';
import GrowAPlantGame from './games/GrowAPlantGame';
import SolarPowerPuzzleGame from './games/SolarPowerPuzzleGame';
import BuildHabitatGame from './games/BuildHabitatGame';
import FoodChainBuilderGame from './games/FoodChainBuilderGame';
import WeatherSeasonsMatchGame from './games/WeatherSeasonsMatchGame';

const ICON_MAP = {
  Puzzle,
  HelpCircle,
  Recycle,
  PawPrint,
  ArrowLeftRight,
  Palette,
  Waves,
  Sprout,
  Sun,
  Trees,
  GitBranch,
  CloudSun,
};

const GAME_COMPONENTS = {
  matching: PictureMatchingGame,
  quiz: NatureQuizGame,
  recycling: RecyclingChallengeGame,
  animals: AnimalMatchingGame,
  sorting: SimpleSortingGame,
  colour: ColourAndDiscoverGame,
  'ocean-cleanup': OceanCleanupGame,
  'grow-plant': GrowAPlantGame,
  'solar-puzzle': SolarPowerPuzzleGame,
  'build-habitat': BuildHabitatGame,
  'food-chain': FoodChainBuilderGame,
  'weather-match': WeatherSeasonsMatchGame,
};

export default function PlayAndLearnSection({ ageStage, onChangeAgeStage }) {
  const [selectedCategory, setSelectedCategory] = useState('All Games');
  const [activeGameId, setActiveGameId] = useState(null);
  const [lastSurpriseId, setLastSurpriseId] = useState(null);
  const [completedGameIds, setCompletedGameIds] = useState([]);
  const sectionTopRef = useRef(null);

  const visibleGames =
    selectedCategory === 'All Games'
      ? GAMES_CATALOG
      : GAMES_CATALOG.filter((g) => g.category === selectedCategory);

  const activeGame = GAMES_CATALOG.find((g) => g.id === activeGameId) || null;
  const ActiveGameComponent = activeGame ? GAME_COMPONENTS[activeGame.id] : null;

  const launchGame = (gameId) => {
    setActiveGameId(gameId);
    if (sectionTopRef.current) {
      sectionTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSurpriseMe = () => {
    const excludeId = activeGameId || lastSurpriseId;
    const pickedId = pickSurpriseGameId(GAMES_CATALOG, excludeId);
    if (pickedId) {
      setLastSurpriseId(pickedId);
      launchGame(pickedId);
    }
  };

  const handleCompleteGame = (gameId) => {
    setCompletedGameIds((prev) => (prev.includes(gameId) ? prev : [...prev, gameId]));
  };

  return (
    <section
      id="play"
      ref={sectionTopRef}
      className="py-16 sm:py-24 bg-gradient-to-b from-[#FFFDF7] via-[#FFF9EC]/60 to-[#FFFDF7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF9DE] border border-[#FFE47A] text-[#A85000] text-sm font-extrabold mb-3">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            12 Interactive Climate &amp; Nature Games
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E3A34]">
            Let&apos;s Play &amp; Learn!
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A665F] font-semibold">
            Welcome to Clidemy’s playful mini game universe! Pick a game below or spin{' '}
            <strong className="text-[#4C2FA0]">Surprise Me</strong> for an instant eco-adventure.
          </p>
        </div>

        {/* Top Control Hub: Surprise Me, Age Difficulty Toggle, & Games Played Counter */}
        <div className="bg-white border-2 border-[#E2F3EA] rounded-[2rem] p-4 sm:p-5 shadow-card mb-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleSurpriseMe}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#9676F6] via-[#FF7E67] to-[#FFC93C] text-white font-display font-bold text-base sm:text-lg shadow-md hover:brightness-105 transition-all"
            >
              <Dices className="w-5 h-5" aria-hidden="true" />
              <span>🎲 Surprise Me!</span>
            </motion.button>

            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#E9F9EE] border border-[#9CE5B4] text-[#1E6F4E] text-sm font-extrabold">
              <Trophy className="w-4 h-4 text-[#FF9A3C]" aria-hidden="true" />
              <span>
                {completedGameIds.length} / {GAMES_CATALOG.length} Games Completed
              </span>
            </div>
          </div>

          {/* Age Difficulty Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#4A665F]">
              Difficulty:
            </span>
            <div
              className="inline-flex items-center bg-[#FFF9DE] border border-[#FFE47A] rounded-full p-1"
              role="group"
              aria-label="Choose game difficulty"
            >
              <button
                type="button"
                onClick={() => onChangeAgeStage && onChangeAgeStage('early')}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition-all ${
                  ageStage === 'early'
                    ? 'bg-[#FFC93C] text-[#1E3A34] shadow-sm'
                    : 'text-[#4A665F] hover:text-[#1E3A34]'
                }`}
              >
                Little Explorers (3–5)
              </button>
              <button
                type="button"
                onClick={() => onChangeAgeStage && onChangeAgeStage('primary')}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition-all ${
                  ageStage === 'primary'
                    ? 'bg-[#38B86D] text-white shadow-sm'
                    : 'text-[#4A665F] hover:text-[#1E3A34]'
                }`}
              >
                Big Explorers (6–8)
              </button>
            </div>
          </div>
        </div>

        {/* Active Game Stage OR 12-Game Library Grid */}
        {activeGame && ActiveGameComponent ? (
          <ActiveGameComponent
            key={`${activeGame.id}-${ageStage}`}
            game={activeGame}
            ageStage={ageStage}
            onChangeAgeStage={onChangeAgeStage}
            onBack={() => setActiveGameId(null)}
            onSurpriseMe={handleSurpriseMe}
            onComplete={handleCompleteGame}
          />
        ) : (
          <div>
            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap items-center justify-center gap-2.5 mb-8"
              role="group"
              aria-label="Filter games by category"
            >
              {GAME_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-extrabold border-2 transition-all ${
                      isSelected
                        ? 'bg-[#1E3A34] text-white border-[#1E3A34] shadow-sm'
                        : 'bg-white text-[#1E3A34] border-[#DCECE4] hover:bg-[#E9F9EE]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Responsive 12-Game Library Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {visibleGames.map((game, idx) => {
                const Icon = ICON_MAP[game.iconName] || Sparkles;
                const isDone = completedGameIds.includes(game.id);

                return (
                  <motion.article
                    key={game.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                    whileHover={{ y: -5 }}
                    className={`${game.cardBg} border-2 ${game.cardBorder} rounded-[2rem] p-5 shadow-card flex flex-col justify-between transition-shadow`}
                  >
                    <div>
                      {/* Top Illustration & Badges */}
                      <div className="flex items-start justify-between gap-2 mb-4">
                        <div className="relative w-16 h-16 rounded-2xl bg-white border-2 border-white shadow-sm flex items-center justify-center text-4xl">
                          <span aria-hidden="true">{game.emoji}</span>
                          <span className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-xl bg-[#FFFDF7] border border-[#DCECE4] flex items-center justify-center text-[#1E3A34] shadow-sm">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                        </div>

                        <div className="flex flex-col items-end gap-1.5">
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${game.badgeBg}`}>
                            {game.category}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/90 text-[11px] font-extrabold text-[#4A665F]">
                            {game.ageLabel}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 mb-1.5">
                        <h3 className="font-display text-xl font-bold text-[#1E3A34] leading-snug">
                          {game.title}
                        </h3>
                        {isDone && (
                          <CheckCircle2
                            className="w-5 h-5 text-[#38B86D] shrink-0"
                            aria-label="Completed"
                          />
                        )}
                      </div>

                      <p className="text-sm font-semibold text-[#3E5B54] leading-relaxed mb-5">
                        {game.shortDesc}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => launchGame(game.id)}
                      className={`w-full py-3 px-4 rounded-full font-display font-semibold text-base inline-flex items-center justify-center gap-2 shadow-sm transition-transform hover:scale-[1.02] active:scale-95 ${game.buttonBg}`}
                    >
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span>Play Now</span>
                    </button>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
