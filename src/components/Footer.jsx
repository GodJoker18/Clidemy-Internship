import React from 'react';
import { Mail, Globe, Youtube, Heart, ArrowUp } from 'lucide-react';
import { ClidemyLogo } from './Decorations';
import { getSafeExternalHttpsUrl } from '../utils/security';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#F7F5FF] to-[#E9F9EE] pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Unobstructed Illustrated Nature Landscape + Go Home CTA */}
        <div className="rounded-[2.5rem] overflow-hidden border-4 border-white shadow-storybook mb-10 bg-[#1E3A34]">
          <img
            src="/images/footer-landscape.webp"
            alt="Riya waving goodbye in a sunny wildflower meadow with friendly woodland animals"
            loading="lazy"
            decoding="async"
            className="w-full h-56 sm:h-72 lg:h-80 object-cover object-center"
          />
          <div className="bg-[#1E3A34] px-6 py-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-white">
              <h2 className="font-display text-[24px] sm:text-[28px] font-bold">
                See You on the Next Adventure!
              </h2>
              <p className="text-[18px] font-semibold text-[#D6F5E0] mt-1">
                Keep exploring nature every day with Riya &amp; friends!
              </p>
            </div>
            <a
              href="#home"
              className="min-h-[54px] shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FFC93C] hover:bg-[#F5BC22] text-[#1E3A34] font-display font-bold text-[18px] shadow-md hover:scale-105 transition-transform"
            >
              <ArrowUp className="w-5 h-5" aria-hidden="true" />
              <span>Go Home</span>
            </a>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#CBE7D6]">
          <div className="space-y-3">
            <ClidemyLogo size="sm" />
            <p className="text-[16px] font-semibold text-[#3E5B54] leading-relaxed">
              Clidemy (The Climate Academy) inspires young learners and families to love and care
              for our planet.
            </p>
          </div>

          <div>
            <h4 className="font-display text-[20px] font-bold text-[#1E3A34] mb-3">Explore</h4>
            <ul className="space-y-2 text-[17px] font-bold text-[#3E5B54]">
              <li><a href="#home" className="inline-flex items-center min-h-[40px] hover:text-[#1E6F4E]">Home</a></li>
              <li><a href="#worlds" className="inline-flex items-center min-h-[40px] hover:text-[#1E6F4E]">Explore Worlds</a></li>
              <li><a href="#play" className="inline-flex items-center min-h-[40px] hover:text-[#1E6F4E]">Play Games</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-[20px] font-bold text-[#1E3A34] mb-3">Learn</h4>
            <ul className="space-y-2 text-[17px] font-bold text-[#3E5B54]">
              <li><a href="#videos" className="inline-flex items-center min-h-[40px] hover:text-[#1E6F4E]">Watch &amp; Learn</a></li>
              <li><a href="#missions" className="inline-flex items-center min-h-[40px] hover:text-[#1E6F4E]">Earth Hero Missions</a></li>
              <li><a href="#parents" className="inline-flex items-center min-h-[40px] hover:text-[#1E6F4E]">For Parents</a></li>
              <li><a href="#privacy" className="inline-flex items-center min-h-[40px] hover:text-[#1E6F4E]">Privacy Promise</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-[20px] font-bold text-[#1E3A34] mb-3">Connect</h4>
            <ul className="space-y-2 text-[17px] font-bold text-[#3E5B54]">
              <li>
                <a
                  href="mailto:ask@clidemy.com"
                  className="inline-flex items-center gap-2 min-h-[40px] hover:text-[#1E6F4E]"
                >
                  <Mail className="w-5 h-5 text-[#38B86D]" aria-hidden="true" />
                  <span>ask@clidemy.com</span>
                </a>
              </li>
              <li>
                <a
                  href={getSafeExternalHttpsUrl('https://clidemy.com/')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[40px] hover:text-[#1E6F4E]"
                >
                  <Globe className="w-5 h-5 text-[#59C3F7]" aria-hidden="true" />
                  <span>clidemy.com</span>
                </a>
              </li>
              <li>
                <a
                  href={getSafeExternalHttpsUrl('https://www.youtube.com/results?search_query=CliDemy+The+Climate+Academy')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[40px] hover:text-[#1E6F4E]"
                >
                  <Youtube className="w-5 h-5 text-[#FF7E67]" aria-hidden="true" />
                  <span>CliDemy on YouTube</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[15px] font-bold text-[#4A665F]">
          <p>© {new Date().getFullYear()} Clidemy – The Climate Academy. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="w-4 h-4 text-[#FF7E67] fill-current" aria-hidden="true" /> for
            Little Planet Heroes
          </p>
        </div>
      </div>
    </footer>
  );
}
