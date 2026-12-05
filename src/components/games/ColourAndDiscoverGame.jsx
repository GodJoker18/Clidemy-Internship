import React, { useState } from 'react';
import GameShell from './GameShell';

const PALETTE = [
  { name: 'Sky Blue', hex: '#59C3F7' },
  { name: 'Leaf Green', hex: '#38B86D' },
  { name: 'Sunshine Yellow', hex: '#FFC93C' },
  { name: 'Coral', hex: '#FF7E67' },
  { name: 'Lavender', hex: '#9676F6' },
  { name: 'Peach', hex: '#FFB87A' },
];

const SCENES = [
  {
    id: 'earth-meadow',
    title: 'Happy Earth Meadow',
    parts: [
      { id: 'sky', label: 'Sky', fact: 'Clean blue skies stay clear when solar panels and electric buses replace smoke!' },
      { id: 'sun', label: 'Sun', fact: 'Our sun sends free clean light to Solar City every single morning!' },
      { id: 'hill', label: 'Hill', fact: 'Green hills hold millions of helpful microbes hiding gently beneath the grass!' },
      { id: 'earth', label: 'Earth', fact: 'Planet Earth is our shared home—every little hero helps it shine!' },
      { id: 'flower', label: 'Flower', fact: 'Bright flowers feed busy honeybees and butterflies in Riya’s meadow!' },
      { id: 'cloud', label: 'Cloud', fact: 'Fluffy clouds carry gentle rainwater to thirsty roots and forest trees!' },
    ],
  },
  {
    id: 'ocean-reef',
    title: 'Coral Reef Friends',
    parts: [
      { id: 'water', label: 'Ocean Water', fact: 'Clean turquoise oceans keep whales, sea turtles, and reefs healthy!' },
      { id: 'whale', label: 'Smiling Whale', fact: 'Whales help ocean ecosystems thrive by moving nutrients through the sea!' },
      { id: 'coralLeft', label: 'Coral Arch', fact: 'Coral reefs are underwater cities where baby fish hide and grow!' },
      { id: 'coralRight', label: 'Sea Sponge', fact: 'Sea sponges gently filter seawater like nature’s tiny ocean vacuum!' },
      { id: 'fish', label: 'Reef Fish', fact: 'Colorful reef fish keep algae balanced on healthy coral reefs!' },
      { id: 'sand', label: 'Sandy Seafloor', fact: 'Keeping plastic litter off beaches protects the sandy ocean floor!' },
    ],
  },
];

export default function ColourAndDiscoverGame({
  game,
  ageStage,
  onChangeAgeStage,
  onBack,
  onSurpriseMe,
  onComplete,
}) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [brush, setBrush] = useState('#38B86D');
  const [paintedMap, setPaintedMap] = useState({});
  const [latestFact, setLatestFact] = useState(
    'Pick a crayon color and tap any part of the illustration to color it and reveal a nature fact!'
  );

  const scene = SCENES[sceneIdx];
  const paintedCount = Object.keys(paintedMap).length;
  const totalParts = scene.parts.length;
  const isCompleted = paintedCount === totalParts;

  const restart = () => {
    setPaintedMap({});
    setLatestFact('Canvas cleared! Pick a pastel crayon and tap shapes to discover nature facts.');
  };

  const switchScene = (idx) => {
    setSceneIdx(idx);
    setPaintedMap({});
    setLatestFact(`Switched to ${SCENES[idx].title}! Color every part to unlock all facts.`);
  };

  const paintRegion = (partId) => {
    const partInfo = scene.parts.find((p) => p.id === partId);
    const nextMap = { ...paintedMap, [partId]: brush };
    setPaintedMap(nextMap);
    if (partInfo) {
      setLatestFact(`${partInfo.label}: ${partInfo.fact}`);
    }
    if (Object.keys(nextMap).length === totalParts && !isCompleted && onComplete) {
      onComplete(game.id);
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
      progressCurrent={paintedCount}
      progressTotal={totalParts}
      progressLabel={`${paintedCount}/${totalParts} parts coloured`}
      scoreLabel={scene.title}
      feedback={latestFact}
      feedbackTone={isCompleted ? 'success' : 'info'}
      isCompleted={isCompleted}
      completionMessage={`Beautiful artwork! You coloured ${scene.title} and discovered all ${totalParts} facts!`}
    >
      {/* Scene Switcher + Crayon Palette */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex flex-wrap gap-2">
          {SCENES.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => switchScene(idx)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border-2 transition-all ${
                sceneIdx === idx
                  ? 'bg-[#9676F6] text-white border-[#9676F6]'
                  : 'bg-[#F3EEFF] text-[#4C2FA0] border-[#D2C2FF]'
              }`}
            >
              {sc.title}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Crayon palette">
          <span className="text-xs font-extrabold text-[#4A665F] mr-1">Crayons:</span>
          {PALETTE.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => setBrush(c.hex)}
              aria-label={`Select ${c.name} crayon`}
              className={`w-9 h-9 rounded-full border-4 transition-transform ${
                brush === c.hex ? 'border-[#1E3A34] scale-110 shadow-md' : 'border-white shadow-sm'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* Interactive SVG Canvas */}
      <div className="rounded-3xl overflow-hidden border-2 border-[#D2C2FF] bg-white p-3">
        {scene.id === 'earth-meadow' ? (
          <svg viewBox="0 0 600 260" className="w-full h-auto rounded-2xl cursor-pointer">
            <rect
              x="0"
              y="0"
              width="600"
              height="260"
              fill={paintedMap.sky || '#F2FAFF'}
              onClick={() => paintRegion('sky')}
            />
            <circle
              cx="86"
              cy="64"
              r="34"
              fill={paintedMap.sun || '#FFFDF0'}
              stroke="#1E3A34"
              strokeWidth="3"
              onClick={() => paintRegion('sun')}
            />
            <path
              d="M415 58 Q432 38 456 44 Q478 32 496 48 Q518 52 514 70 L414 70 Q400 66 415 58 Z"
              fill={paintedMap.cloud || '#FFFFFF'}
              stroke="#1E3A34"
              strokeWidth="3"
              onClick={() => paintRegion('cloud')}
            />
            <path
              d="M0 185 Q180 125 360 175 T600 165 L600 260 L0 260 Z"
              fill={paintedMap.hill || '#F2FBF5'}
              stroke="#1E3A34"
              strokeWidth="3"
              onClick={() => paintRegion('hill')}
            />
            <circle
              cx="300"
              cy="132"
              r="58"
              fill={paintedMap.earth || '#EBF7FF'}
              stroke="#1E3A34"
              strokeWidth="3"
              onClick={() => paintRegion('earth')}
            />
            <circle cx="282" cy="128" r="4.5" fill="#1E3A34" pointerEvents="none" />
            <circle cx="318" cy="128" r="4.5" fill="#1E3A34" pointerEvents="none" />
            <path
              d="M286 144 Q300 156 314 144"
              fill="none"
              stroke="#1E3A34"
              strokeWidth="3.5"
              strokeLinecap="round"
              pointerEvents="none"
            />
            <line x1="485" y1="195" x2="485" y2="128" stroke="#1E3A34" strokeWidth="4" pointerEvents="none" />
            <circle
              cx="485"
              cy="115"
              r="25"
              fill={paintedMap.flower || '#FFF7F4'}
              stroke="#1E3A34"
              strokeWidth="3"
              onClick={() => paintRegion('flower')}
            />
            <circle cx="485" cy="115" r="9" fill="#FFC93C" stroke="#1E3A34" strokeWidth="2.5" pointerEvents="none" />
          </svg>
        ) : (
          <svg viewBox="0 0 600 260" className="w-full h-auto rounded-2xl cursor-pointer">
            <rect
              x="0"
              y="0"
              width="600"
              height="260"
              fill={paintedMap.water || '#EDF9FF'}
              onClick={() => paintRegion('water')}
            />
            <path
              d="M0 212 Q160 192 320 210 T600 205 L600 260 L0 260 Z"
              fill={paintedMap.sand || '#FFF8E8'}
              stroke="#1E3A34"
              strokeWidth="3"
              onClick={() => paintRegion('sand')}
            />
            {/* Whale */}
            <path
              d="M165 110 Q235 62 315 105 Q335 128 308 152 Q240 172 175 148 Q145 142 135 120 Q148 112 165 110 Z"
              fill={paintedMap.whale || '#F3FAFF'}
              stroke="#1E3A34"
              strokeWidth="3"
              onClick={() => paintRegion('whale')}
            />
            <circle cx="275" cy="120" r="4" fill="#1E3A34" pointerEvents="none" />
            {/* Coral Left */}
            <path
              d="M55 215 L55 152 Q55 134 72 134 Q86 134 86 154 L86 175 Q98 156 112 165 Q122 175 106 215 Z"
              fill={paintedMap.coralLeft || '#FFF2F0'}
              stroke="#1E3A34"
              strokeWidth="3"
              onClick={() => paintRegion('coralLeft')}
            />
            {/* Coral Right */}
            <path
              d="M490 215 Q480 155 508 148 Q530 144 532 178 Q552 160 562 176 Q568 192 548 215 Z"
              fill={paintedMap.coralRight || '#F6F2FF'}
              stroke="#1E3A34"
              strokeWidth="3"
              onClick={() => paintRegion('coralRight')}
            />
            {/* Reef Fish */}
            <ellipse
              cx="425"
              cy="128"
              rx="34"
              ry="22"
              fill={paintedMap.fish || '#FFF9E8'}
              stroke="#1E3A34"
              strokeWidth="3"
              onClick={() => paintRegion('fish')}
            />
            <polygon
              points="456,128 482,110 482,146"
              fill={paintedMap.fish || '#FFF9E8'}
              stroke="#1E3A34"
              strokeWidth="3"
              onClick={() => paintRegion('fish')}
            />
            <circle cx="408" cy="124" r="3.5" fill="#1E3A34" pointerEvents="none" />
          </svg>
        )}
      </div>
    </GameShell>
  );
}
