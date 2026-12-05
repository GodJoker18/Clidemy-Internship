import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Captions,
  Maximize2,
  Minimize2,
  ArrowLeft,
  Film,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { CLIDEMY_VIDEOS } from '../data/clidemyData';
import { getSafeExternalHttpsUrl } from '../utils/security';

const CATEGORIES = ['All', 'Microbes Forest', 'Solar City', 'EV Street'];

export default function VideoLearningSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);

  // Interactive Story Player state (never autoplays with sound)
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [progress, setProgress] = useState(0);
  const playerContainerRef = useRef(null);

  const visibleVideos =
    selectedCategory === 'All'
      ? CLIDEMY_VIDEOS
      : CLIDEMY_VIDEOS.filter((v) => v.series === selectedCategory);

  const closePlayer = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsPlaying(false);
    setProgress(0);
    setActiveVideo(null);
  };

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closePlayer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Gentle simulated animated playback progress when user presses Play
  useEffect(() => {
    if (!isPlaying || !activeVideo) return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + 2;
      });
    }, 220);
    return () => clearInterval(timer);
  }, [isPlaying, activeVideo]);

  const openVideoPlayer = (video) => {
    setActiveVideo(video);
    setIsPlaying(false);
    setProgress(0);
    setShowCaptions(true);
  };

  const togglePlayPause = () => {
    if (!activeVideo) return;
    if (isPlaying) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
      return;
    }

    if (progress >= 100) setProgress(0);
    setIsPlaying(true);

    if (!isMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        `${activeVideo.title}. ${activeVideo.captionSummary}`
      );
      utterance.rate = 0.94;
      utterance.pitch = 1.08;
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (nextMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const toggleFullscreen = () => {
    const el = playerContainerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <section
      id="videos"
      className="py-16 sm:py-24 bg-[#F3EEFF]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#D2C2FF] text-[#4C2FA0] text-[15px] font-extrabold mb-3">
              <Film className="w-5 h-5" aria-hidden="true" />
              <span>Watch &amp; Learn</span>
            </span>
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold text-[#1E3A34]">
              Tiny Videos, BIG Discoveries!
            </h2>
            <p className="mt-2.5 text-[18px] sm:text-[20px] text-[#3E5B54] font-semibold max-w-2xl">
              Watch short animated stories with Riya, Reema, and Dr. Root!
            </p>
          </div>

          {/* Simple Topic Categories (48px+ targets) */}
          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter videos by topic">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[48px] px-5 py-2.5 rounded-full text-[16px] font-extrabold border-2 transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#9676F6] text-white border-[#9676F6] shadow-sm'
                    : 'bg-white text-[#1E3A34] border-[#D2C2FF] hover:bg-[#F3EEFF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Large Video Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleVideos.map((video, idx) => (
            <motion.article
              key={video.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-[2.25rem] border-2 border-[#D2C2FF] p-5 shadow-card flex flex-col justify-between"
            >
              <div>
                {/* Large Thumbnail + Big Play Button */}
                <button
                  type="button"
                  onClick={() => openVideoPlayer(video)}
                  aria-label={`Watch ${video.title}`}
                  className="group relative w-full rounded-3xl overflow-hidden mb-5 focus:outline-none"
                >
                  <img
                    src={video.thumbnail}
                    alt={`${video.title} video thumbnail`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1E3A34]/15 group-hover:bg-[#1E3A34]/10 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-20 h-20 rounded-full bg-white/95 text-[#FF7E67] flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-9 h-9 fill-current ml-1" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#1E3A34]/90 text-white text-[14px] font-extrabold inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    {video.duration}
                  </span>
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className={`px-3.5 py-1 rounded-full text-[14px] font-extrabold ${video.categoryColor}`}>
                    {video.series}
                  </span>
                  <span className="text-[15px] font-extrabold text-[#4A665F]">{video.ageFit}</span>
                </div>

                <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#1E3A34] leading-snug mb-2">
                  {video.title}
                </h3>
                <p className="text-[18px] text-[#3E5B54] font-semibold leading-relaxed mb-5">
                  {video.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openVideoPlayer(video)}
                className="w-full min-h-[54px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#9676F6] hover:bg-[#825EEB] text-white font-display font-semibold text-[18px] sm:text-[19px] shadow-sm transition-transform hover:scale-[1.02] active:scale-95"
              >
                <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                <span>Watch Now</span>
              </button>
            </motion.article>
          ))}
        </div>

        {/* Explore All Videos CTA */}
        <div className="mt-12 text-center">
          <a
            href={getSafeExternalHttpsUrl('https://www.youtube.com/results?search_query=CliDemy+The+Climate+Academy')}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[58px] inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white hover:bg-[#FFF9DE] text-[#4C2FA0] border-2 border-[#D2C2FF] font-display font-semibold text-[19px] shadow-sm hover:scale-[1.03] transition-all"
          >
            <Film className="w-6 h-6" aria-hidden="true" />
            <span>Explore All Videos</span>
            <ExternalLink className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Large Kid-Friendly Video Player Modal (No Autoplay) */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1E3A34]/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-player-title"
          >
            <motion.div
              ref={playerContainerRef}
              initial={{ scale: 0.94, y: 14 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 14 }}
              className="bg-[#FFFDF7] border-4 border-white rounded-[2.25rem] max-w-4xl w-full overflow-hidden shadow-2xl max-h-[94vh] flex flex-col"
            >
              {/* Top Bar with Back to Videos */}
              <div className="px-5 py-4 bg-white border-b-2 border-[#EAE4FF] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={closePlayer}
                  className="min-h-[50px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F3EEFF] hover:bg-[#E5DCFF] text-[#4C2FA0] font-display font-semibold text-[18px] transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                  <span>Back to Videos</span>
                </button>

                <span className={`px-3.5 py-1.5 rounded-full text-[15px] font-extrabold ${activeVideo.categoryColor}`}>
                  {activeVideo.series} • {activeVideo.duration}
                </span>
              </div>

              {/* Large Video Stage */}
              <div className="relative bg-[#1E3A34] overflow-hidden flex-1 min-h-[260px] sm:min-h-[360px]">
                <motion.img
                  src={activeVideo.thumbnail}
                  alt={activeVideo.title}
                  animate={isPlaying ? { scale: [1, 1.07, 1.03] } : { scale: 1 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full h-64 sm:h-96 object-cover"
                />

                {/* Center Play/Pause Overlay when Paused */}
                {!isPlaying && (
                  <div className="absolute inset-0 bg-[#1E3A34]/30 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={togglePlayPause}
                      aria-label="Play story preview"
                      className="w-24 h-24 rounded-full bg-white text-[#FF7E67] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
                    >
                      <Play className="w-11 h-11 fill-current ml-1" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {/* Live Captions Bar */}
                {showCaptions && (
                  <div className="absolute inset-x-4 bottom-4 bg-[#1E3A34]/90 text-white rounded-2xl px-4 py-3 text-center">
                    <p className="text-[16px] sm:text-[18px] font-bold leading-snug">
                      {activeVideo.captionSummary}
                    </p>
                  </div>
                )}
              </div>

              {/* Progress Bar + Large Labeled Controls */}
              <div className="p-5 sm:p-6 bg-white space-y-4">
                <div className="w-full h-3 rounded-full bg-[#EAE4FF] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#9676F6] to-[#38B86D] transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={togglePlayPause}
                      className="min-h-[50px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#38B86D] hover:bg-[#2DA45E] text-white font-display font-semibold text-[18px]"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-5 h-5" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                          <span>Play</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-pressed={isMuted}
                      className="min-h-[50px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFF9DE] hover:bg-[#FFE8A3] border border-[#FFE47A] text-[#1E3A34] font-extrabold text-[16px]"
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="w-5 h-5" aria-hidden="true" />
                          <span>Muted</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-5 h-5" aria-hidden="true" />
                          <span>Sound On</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowCaptions((c) => !c)}
                      aria-pressed={showCaptions}
                      className={`min-h-[50px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full border font-extrabold text-[16px] ${
                        showCaptions
                          ? 'bg-[#F3EEFF] border-[#9676F6] text-[#4C2FA0]'
                          : 'bg-white border-[#DCECE4] text-[#4A665F]'
                      }`}
                    >
                      <Captions className="w-5 h-5" aria-hidden="true" />
                      <span>Captions</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      className="min-h-[50px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#E6F6FF] hover:bg-[#CBEFFF] border border-[#AEE2FF] text-[#0E5A8A] font-extrabold text-[16px]"
                    >
                      {isFullscreen ? (
                        <>
                          <Minimize2 className="w-5 h-5" aria-hidden="true" />
                          <span>Exit Full</span>
                        </>
                      ) : (
                        <>
                          <Maximize2 className="w-5 h-5" aria-hidden="true" />
                          <span>Fullscreen</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={getSafeExternalHttpsUrl(activeVideo.youtubeSearchUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch ${activeVideo.title} on YouTube (opens external website)`}
                    className="min-h-[50px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF7E67] hover:bg-[#F56A51] text-white font-display font-semibold text-[17px]"
                  >
                    <span>Watch on YouTube (External)</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                <div>
                  <h3
                    id="video-player-title"
                    className="font-display text-[22px] sm:text-[24px] font-bold text-[#1E3A34]"
                  >
                    {activeVideo.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
