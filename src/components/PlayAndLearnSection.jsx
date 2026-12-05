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
  Grid,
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
  const [showAllGames, setShowAllGames] = useState(false);
  const [activeGameId, setActiveGameId] = useState(null);
  const [lastSurpriseId, setLastSurpriseId] = useState(null);
  const [completedGameIds, setCompletedGameIds] = useState([]);
  const sectionTopRef = useRef(null);

  const filteredGames =
    selectedCategory === 'All Games'
      ? GAMES_CATALOG
      : GAMES_CATALOG.filter((g) => g.category === selectedCategory);

  // Show 4 featured games initially when viewing All Games unless expanded
  const visibleGames =
    selectedCategory === 'All Games' && !showAllGames
      ? filteredGames.slice(0, 4)
      : filteredGames;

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
      className="py-16 sm:py-24 bg-[#FFFDF7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF9DE] border border-[#FFE47A] text-[#8A4600] text-[15px] font-extrabold mb-3">
            <Sparkles className="w-5 h-5" aria-hidden="true" />
            <span>Play &amp; Learn</span>
          </span>
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold text-[#1E3A34]">
            Let&apos;s Play &amp; Learn!
          </h2>
          <p className="mt-3 text-[18px] sm:text-[20px] text-[#3E5B54] font-semibold">
            Pick a colorful game below or tap <strong>Surprise Me</strong> to jump right in!
          </p>
        </div>

        {/* Clean Control Hub: Big Surprise Me + Completed Stars + Difficulty Toggle */}
        <div className="bg-[#FFF9DE]/60 border-2 border-[#FFE47A] rounded-[2rem] p-4 sm:p-5 shadow-card mb-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleSurpriseMe}
              className="min-h-[56px] inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#9676F6] hover:bg-[#825EEB] text-white font-display font-semibold text-[19px] shadow-md transition-all"
            >
              <Dices className="w-6 h-6" aria-hidden="true" />
              <span>🎲 Surprise Me!</span>
            </motion.button>

            <div className="min-h-[50px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border-2 border-[#9CE5B4] text-[#1E6F4E] text-[16px] font-extrabold">
              <Trophy className="w-5 h-5 text-[#FF9A3C]" aria-hidden="true" />
              <span>
                {completedGameIds.length} / {GAMES_CATALOG.length} Played
              </span>
            </div>
          </div>

          <div
            className="inline-flex flex-wrap items-center justify-center bg-white border-2 border-[#DCECE4] rounded-full p-1.5 gap-1"
            role="group"
            aria-label="Choose game difficulty"
          >
            <button
              type="button"
              onClick={() => onChangeAgeStage && onChangeAgeStage('early')}
              className={`min-h-[46px] px-4 py-2 rounded-full text-[15px] sm:text-[16px] font-extrabold transition-all ${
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
              className={`min-h-[46px] px-4 py-2 rounded-full text-[15px] sm:text-[16px] font-extrabold transition-all ${
                ageStage === 'primary'
                  ? 'bg-[#38B86D] text-white shadow-sm'
                  : 'text-[#4A665F] hover:text-[#1E3A34]'
              }`}
            >
              Big Explorers (6–8)
            </button>
          </div>
        </div>

        {/* Active Playable Game OR Clean Game Library */}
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
            {/* Simple Category Filter Pills (>= 48px touch targets) */}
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
                    onClick={() => {
                      setSelectedCategory(category);
                      if (category !== 'All Games') setShowAllGames(true);
                    }}
                    className={`min-h-[48px] px-5 py-2.5 rounded-full text-[16px] font-extrabold border-2 transition-all ${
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

            {/* Game Cards Grid (Shows 4 games initially + See All 12 Games CTA) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {visibleGames.map((game, idx) => {
                const Icon = ICON_MAP[game.iconName] || Sparkles;
                const isDone = completedGameIds.includes(game.id);

                return (
                  <motion.article
                    key={game.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.2) }}
                    whileHover={{ y: -5 }}
                    className={`${game.cardBg} border-2 ${game.cardBorder} rounded-[2rem] p-5 sm:p-6 shadow-card flex flex-col justify-between transition-shadow`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-4">
                        <div className="relative w-16 h-16 rounded-2xl bg-white border-2 border-white shadow-sm flex items-center justify-center text-4xl">
                          <span aria-hidden="true">{game.emoji}</span>
                          <span className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-xl bg-[#FFFDF7] border border-[#DCECE4] flex items-center justify-center text-[#1E3A34] shadow-sm">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                        </div>

                        <span className={`px-3 py-1 rounded-full text-[14px] font-extrabold ${game.badgeBg}`}>
                          {game.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#1E3A34] leading-snug">
                          {game.title}
                        </h3>
                        {isDone && (
                          <CheckCircle2
                            className="w-5 h-5 text-[#38B86D] shrink-0"
                            aria-label="Completed"
                          />
                        )}
                      </div>

                      <p className="text-[18px] font-semibold text-[#3E5B54] leading-relaxed mb-6">
                        {game.shortDesc}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => launchGame(game.id)}
                      className={`w-full min-h-[54px] py-3.5 px-5 rounded-full font-display font-semibold text-[18px] inline-flex items-center justify-center gap-2 shadow-sm transition-transform hover:scale-[1.02] active:scale-95 ${game.buttonBg}`}
                    >
                      <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                      <span>Play Game</span>
                    </button>
                  </motion.article>
                );
              })}
            </div>

            {/* Prominent "See All Games" Toggle */}
            {selectedCategory === 'All Games' && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllGames((prev) => !prev)}
                  className="min-h-[58px] inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#FF7E67] hover:bg-[#F56A51] text-white font-display font-semibold text-[19px] sm:text-[20px] shadow-pill-orange hover:scale-[1.03] active:scale-95 transition-all"
                >
                  <Grid className="w-6 h-6" aria-hidden="true" />
                  <span>
                    {showAllGames
                      ? 'Show Fewer Games'
                      : `See All ${GAMES_CATALOG.length} Games`}
                  </span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
