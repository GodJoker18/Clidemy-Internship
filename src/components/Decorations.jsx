import React from 'react';
import { motion } from 'framer-motion';

export function ClidemyLogo({ size = 'md' }) {
  const iconSize = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';
  const textSize = size === 'sm' ? 'text-xl' : 'text-2xl';
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label="Clidemy Home"
    >
      <div
        className={`${iconSize} rounded-2xl bg-gradient-to-br from-[#38B86D] via-[#59C3F7] to-[#FFC93C] p-0.5 shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3`}
      >
        <div className="w-full h-full bg-[#FFFDF7] rounded-[14px] flex items-center justify-center">
          <svg
            viewBox="0 0 40 40"
            className="w-7 h-7"
            fill="none"
            aria-hidden="true"
          >
            {/* Friendly Earth + Sprout emblem */}
            <circle cx="20" cy="22" r="13" fill="#59C3F7" />
            <path
              d="M12 19C14 15 19 14 22 16C24 17.5 22 21 25 23C28 24.5 28 28 24 31C20 33 14 31 12 27C10.5 24 10.5 21 12 19Z"
              fill="#38B86D"
            />
            <path
              d="M25 13C27 12 30 14 31 17C28 18 26 16.5 25 13Z"
              fill="#38B86D"
            />
            {/* Tiny smiling sprout on top */}
            <path
              d="M20 9C20 6 23 3 27 4C26 7.5 23 9.5 20 9Z"
              fill="#38B86D"
            />
            <path
              d="M20 9C20 6.5 17.5 4.5 14.5 5.5C15.5 8 17.5 9.5 20 9Z"
              fill="#9CE5B4"
            />
            <circle cx="17.5" cy="22" r="1.3" fill="#1E3A34" />
            <circle cx="23.5" cy="22" r="1.3" fill="#1E3A34" />
            <path
              d="M18.5 25C19.5 26.3 21.5 26.3 22.5 25"
              stroke="#1E3A34"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${textSize} font-display font-bold text-[#1E3A34] tracking-tight`}>
          Cli<span className="text-[#38B86D]">demy</span>
        </span>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#4A665F]">
          Planet Heroes
        </span>
      </div>
    </a>
  );
}

export function FloatingCloud({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M26 54H95C105.5 54 114 45.5 114 35C114 25.4 106.8 17.5 97.5 16.2C93.9 7.8 85.5 2 75.8 2C64.6 2 55.2 9.8 52.8 20.2C49.9 18.8 46.6 18 43 18C31.4 18 22 27.4 22 39C22 39.8 22.1 40.6 22.2 41.4C14.8 42.3 9 48.6 9 56.2"
        fill="white"
        fillOpacity="0.92"
      />
      <ellipse cx="62" cy="42" rx="46" ry="14" fill="white" fillOpacity="0.95" />
    </svg>
  );
}

export function FloatingButterfly({ className = '', color = '#FF7E67' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="16" cy="18" rx="10" ry="8" transform="rotate(-22 16 18)" fill={color} fillOpacity="0.88" />
      <ellipse cx="32" cy="18" rx="10" ry="8" transform="rotate(22 32 18)" fill={color} fillOpacity="0.88" />
      <ellipse cx="17" cy="30" rx="7" ry="6" transform="rotate(15 17 30)" fill="#FFE47A" fillOpacity="0.9" />
      <ellipse cx="31" cy="30" rx="7" ry="6" transform="rotate(-15 31 30)" fill="#FFE47A" fillOpacity="0.9" />
      <rect x="22.5" y="14" width="3" height="20" rx="1.5" fill="#1E3A34" />
      <path d="M23 14C21 10 18 9 17 10" stroke="#1E3A34" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M25 14C27 10 30 9 31 10" stroke="#1E3A34" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function FloatingLeaf({ className = '', color = '#38B86D' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 32C8 16 18 7 33 7C33 22 24 32 8 32Z"
        fill={color}
        fillOpacity="0.85"
      />
      <path
        d="M8 32C15 24 22 17 31 9"
        stroke="#FFFDF7"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CelebrationBurst({ active }) {
  if (!active) return null;
  const particles = [
    { x: -70, y: -60, color: '#38B86D', delay: 0 },
    { x: 65, y: -70, color: '#FFC93C', delay: 0.05 },
    { x: -95, y: -15, color: '#59C3F7', delay: 0.1 },
    { x: 90, y: -20, color: '#FF7E67', delay: 0.08 },
    { x: -35, y: -85, color: '#9676F6', delay: 0.04 },
    { x: 30, y: -90, color: '#38B86D', delay: 0.12 },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center" aria-hidden="true">
      <div className="relative">
        {particles.map((p, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.4, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.5, 1.2, 1],
              x: p.x * 1.4,
              y: p.y * 1.4,
              rotate: idx % 2 === 0 ? 120 : -120,
            }}
            transition={{ duration: 1.3, delay: p.delay, ease: 'easeOut' }}
            className="absolute w-4 h-4 rounded-full"
            style={{ backgroundColor: p.color }}
          />
        ))}
      </div>
    </div>
  );
}
