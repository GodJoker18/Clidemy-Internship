import React, { useState, useEffect, useCallback, useRef } from 'react';
import GameShell from './GameShell';
import { shuffleAvoidingOrder } from '../../utils/gameUtils';

const ALL_WEATHER_PAIRS = [
  { id: 'rain', weather: '🌧️ Rainy Day', gear: '☂️ Umbrella & Boots', fact: 'Rain helps fill rivers and waters thirsty forest plants!' },
  { id: 'sunny', weather: '☀️ Sunny Summer', gear: '👒 Sun Hat & Sunglasses', fact: 'Sun hats keep our heads cool while Solar City collects bright sunlight!' },
  { id: 'winter', weather: '❄️ Snowy Winter', gear: '🧥 Warm Coat & Mittens', fact: 'Cozy layers keep us warm on chilly snowy mornings!' },
  { id: 'windy', weather: '💨 Windy Autumn', gear: '🪁 Flying a Kite', fact: 'Gentle autumn breezes lift colorful kites and spin wind turbines!' },
  { id: 'spring', weather: '🌸 Spring Garden', gear: '🌱 Planting Seeds', fact: 'Mild spring days are perfect for planting flowers for bees!' },
  { id: 'cloudy', weather: '⛅ Cool Breezy Day', gear: '🚲 Outdoor Bike Ride', fact: 'Breezy days make cycling and walking extra fun!' },
];

export default function WeatherSeasonsMatchGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const pairCount = ageStage === 'early' ? 4 : 6;
  const prevOrderRef = useRef([]);

  const buildColumns = useCallback(() => {
    const subset = ALL_WEATHER_PAIRS.slice(0, pairCount);
    const left = shuffleAvoidingOrder(subset, prevOrderRef.current, (p) => p.id);
    const right = shuffleAvoidingOrder(subset, left.map((l) => l.id), (p) => p.id);
    prevOrderRef.current = left.map((l) => l.id);
    return { left, right };
  }, [pairCount]);

  const [columns, setColumns] = useState(() => buildColumns());
  const [pickedWeatherId, setPickedWeatherId] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState(
    'Tap a weather or season card on the left, then tap the matching gear or activity!'
  );
  const [feedbackTone, setFeedbackTone] = useState('info');

  const restart = useCallback(() => {
    setColumns(buildColumns());
    setPickedWeatherId(null);
    setMatchedIds([]);
    setAttempts(0);
    setFeedback('Fresh shuffled weather & seasons! Match each day with what fits best.');
    setFeedbackTone('info');
  }, [buildColumns]);

  useEffect(() => {
    restart();
  }, [restart]);

  const isCompleted = matchedIds.length === pairCount;

  const handleRightPick = (item) => {
    if (isCompleted || matchedIds.includes(item.id)) return;
    if (!pickedWeatherId) {
      setFeedback('First tap a weather or season on the left!');
      setFeedbackTone('warn');
      return;
    }

    setAttempts((a) => a + 1);
    if (pickedWeatherId === item.id) {
      const next = [...matchedIds, item.id];
      setMatchedIds(next);
      setPickedWeatherId(null);
      setFeedback(`Great match! ${item.fact}`);
      setFeedbackTone('success');

      if (next.length === pairCount && onComplete) {
        onComplete(game.id);
      }
    } else {
      setFeedback('Almost! Think about what keeps you comfy or is fun in that weather.');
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
      progressLabel={`${matchedIds.length}/${pairCount} seasons matched`}
      scoreLabel={`Tries: ${attempts}`}
      feedback={feedback}
      feedbackTone={feedbackTone}
      isCompleted={isCompleted}
      completionMessage="Yay! You matched every weather and season like a pro!"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#4C2FA0]">
            1. Weather &amp; Season
          </p>
          {columns.left.map((item) => {
            const done = matchedIds.includes(item.id);
            const active = pickedWeatherId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={done}
                onClick={() => {
                  setPickedWeatherId(item.id);
                  setFeedback(`Now pick what goes best with ${item.weather}!`);
                  setFeedbackTone('info');
                }}
                className={`w-full p-4 rounded-2xl border-2 text-left font-extrabold text-base transition-all flex items-center justify-between ${
                  done
                    ? 'bg-[#E9F9EE] border-[#38B86D] text-[#1E6F4E]'
                    : active
                    ? 'bg-[#FFF9DE] border-[#FF9A3C] text-[#1E3A34] scale-[1.02] shadow-md'
                    : 'bg-white border-[#D2C2FF] hover:bg-[#F3EEFF] text-[#1E3A34]'
                }`}
              >
                <span>{item.weather}</span>
                {done && <span className="text-xs px-2 py-0.5 rounded-full bg-white">✓</span>}
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#0E5A8A]">
            2. Gear or Activity
          </p>
          {columns.right.map((item) => {
            const done = matchedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                disabled={done}
                onClick={() => handleRightPick(item)}
                className={`w-full p-4 rounded-2xl border-2 text-left font-extrabold text-base transition-all flex items-center justify-between ${
                  done
                    ? 'bg-[#E9F9EE] border-[#38B86D] text-[#1E6F4E]'
                    : 'bg-[#E6F6FF] border-[#AEE2FF] hover:bg-[#CBEFFF] text-[#1E3A34]'
                }`}
              >
                <span>{item.gear}</span>
                {done && <span className="text-xs px-2 py-0.5 rounded-full bg-white">Matched ✓</span>}
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
