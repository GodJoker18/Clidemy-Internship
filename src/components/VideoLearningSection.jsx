import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Film, Clock, Captions, ExternalLink, X } from 'lucide-react';
import { CLIDEMY_VIDEOS } from '../data/clidemyData';

const CATEGORIES = ['All', 'Microbes Forest', 'Solar City', 'EV Street'];

export default function VideoLearningSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  const visibleVideos =
    selectedCategory === 'All'
      ? CLIDEMY_VIDEOS
      : CLIDEMY_VIDEOS.filter((v) => v.series === selectedCategory);

  return (
    <section
      id="videos"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#FFFDF7] via-[#F3EEFF]/55 to-[#FFFDF7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3EEFF] border border-[#D2C2FF] text-[#4C2FA0] text-sm font-extrabold mb-3">
              <Film className="w-4 h-4" aria-hidden="true" />
              Watch &amp; Wonder with Clidemy
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E3A34]">
              Tiny Videos, BIG Discoveries!
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-[#4A665F] font-semibold max-w-2xl">
              Short, cheerful animated episodes from Clidemy featuring Riya, Reema, and Dr. Root—with
              read-along text summaries for every clip.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter videos by world">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-extrabold border-2 transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#9676F6] text-white border-[#9676F6] shadow-sm'
                    : 'bg-white text-[#1E3A34] border-[#E5DCFF] hover:bg-[#F3EEFF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleVideos.map((video, idx) => (
            <motion.article
              key={video.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-[2rem] border-2 border-[#EAE4FF] p-4 shadow-card flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail + Play Button */}
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Preview video: ${video.title}`}
                  className="group relative w-full rounded-3xl overflow-hidden mb-4 focus:outline-none"
                >
                  <img
                    src={video.thumbnail}
                    alt={`${video.title} thumbnail`}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${video.themeBg} opacity-25 group-hover:opacity-35 transition-opacity`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-white/95 text-[#FF7E67] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#1E3A34]/85 text-white text-xs font-bold inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {video.duration}
                  </span>
                </button>

                {/* Category + Age Fit */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${video.categoryColor}`}>
                    {video.series}
                  </span>
                  <span className="text-xs font-extrabold text-[#4A665F]">{video.ageFit}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#1E3A34] leading-snug mb-2">
                  {video.title}
                </h3>
                <p className="text-sm text-[#4A665F] font-semibold leading-relaxed mb-4">
                  {video.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#F0F4F2] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#4C2FA0] hover:text-[#38B86D] transition-colors"
                >
                  <Captions className="w-4 h-4" aria-hidden="true" />
                  <span>Preview &amp; Captions</span>
                </button>
                <a
                  href={video.youtubeSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-extrabold px-3 py-1.5 rounded-full bg-[#FFF0EC] text-[#B93822] hover:bg-[#FFE0D7]"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Explore All Videos CTA */}
        <div className="mt-10 text-center">
          <a
            href="https://www.youtube.com/results?search_query=CliDemy+The+Climate+Academy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#9676F6] hover:bg-[#825EEB] text-white font-display font-semibold text-lg shadow-md hover:scale-105 transition-all"
          >
            <Film className="w-5 h-5" aria-hidden="true" />
            <span>Explore All Videos on Clidemy</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Accessible Video Story & Captions Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1E3A34]/55 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
          >
            <motion.div
              initial={{ scale: 0.93, y: 14 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.93, y: 14 }}
              className="bg-[#FFFDF7] border-4 border-white rounded-[2.25rem] max-w-xl w-full overflow-hidden shadow-2xl"
            >
              <div className="relative">
                <img
                  src={activeVideo.thumbnail}
                  alt={activeVideo.title}
                  className="w-full h-56 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video preview"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#1E3A34] flex items-center justify-center shadow-md"
                >
                  <X className="w-5 h-5" />
                </button>
                <span
                  className={`absolute bottom-4 left-4 px-3 py-1 rounded-full text-xs font-extrabold ${activeVideo.categoryColor}`}
                >
                  {activeVideo.series} • {activeVideo.duration}
                </span>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <h3
                  id="video-modal-title"
                  className="font-display text-2xl font-bold text-[#1E3A34]"
                >
                  {activeVideo.title}
                </h3>
                <p className="text-sm sm:text-base text-[#3E5B54] font-semibold">
                  {activeVideo.description}
                </p>

                <div className="bg-[#F3EEFF] border-2 border-[#D2C2FF] rounded-2xl p-4">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#4C2FA0] mb-1 inline-flex items-center gap-1.5">
                    <Captions className="w-4 h-4" aria-hidden="true" />
                    Story Captions &amp; Text Alternative
                  </p>
                  <p className="text-sm font-bold text-[#1E3A34] leading-relaxed">
                    {activeVideo.captionSummary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveVideo(null)}
                    className="px-5 py-2.5 rounded-full bg-[#E9F9EE] text-[#1E6F4E] font-bold text-sm"
                  >
                    Back to Gallery
                  </button>
                  <a
                    href={activeVideo.youtubeSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FF7E67] text-white font-display font-semibold shadow-sm hover:brightness-105"
                  >
                    <span>Watch Episode on YouTube</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
