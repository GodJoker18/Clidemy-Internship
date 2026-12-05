import React from 'react';
import { Mail, Globe, Youtube, Heart } from 'lucide-react';
import { ClidemyLogo } from './Decorations';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#F7F5FF] to-[#E9F9EE] pt-10">
      {/* Illustrated Nature Landscape Banner with Riya Waving Goodbye */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] overflow-hidden border-4 border-white shadow-storybook mb-10 bg-[#1E3A34]">
          <img
            src="/images/footer-landscape.jpg"
            alt="Riya waving goodbye in a sunny wildflower meadow with friendly woodland animals"
            className="w-full h-52 sm:h-72 lg:h-80 object-cover object-center"
          />
          <div className="bg-[#1E3A34] px-5 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-white">
              <p className="font-display text-2xl sm:text-3xl font-bold">
                See You on the Next Planet Adventure!
              </p>
              <p className="text-sm sm:text-base font-semibold text-[#D6F5E0] mt-0.5">
                Wave goodbye to Riya &amp; friends—keep exploring nature every day!
              </p>
            </div>
            <a
              href="#home"
              className="shrink-0 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#FFC93C] text-[#1E3A34] font-display font-bold text-sm sm:text-base shadow-md hover:scale-105 transition-transform"
            >
              Back to Top ↑
            </a>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#CBE7D6]">
          <div className="space-y-3">
            <ClidemyLogo size="sm" />
            <p className="text-sm font-semibold text-[#3E5B54] leading-relaxed">
              Clidemy (The Climate Academy) inspires young learners and families to understand
              nature, clean energy, and everyday sustainability with joy and curiosity.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-[#1E3A34] mb-3">Explore</h4>
            <ul className="space-y-2 text-sm font-bold text-[#3E5B54]">
              <li><a href="#home" className="hover:text-[#1E6F4E]">Home</a></li>
              <li><a href="#meet-riya" className="hover:text-[#1E6F4E]">Meet Riya</a></li>
              <li><a href="#worlds" className="hover:text-[#1E6F4E]">Learning Worlds</a></li>
              <li><a href="#play" className="hover:text-[#1E6F4E]">Play &amp; Learn</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-[#1E3A34] mb-3">Learn &amp; Parents</h4>
            <ul className="space-y-2 text-sm font-bold text-[#3E5B54]">
              <li><a href="#videos" className="hover:text-[#1E6F4E]">Tiny Videos</a></li>
              <li><a href="#missions" className="hover:text-[#1E6F4E]">Earth Hero Missions</a></li>
              <li><a href="#parents" className="hover:text-[#1E6F4E]">For Parents &amp; FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-[#1E3A34] mb-3">Connect</h4>
            <ul className="space-y-2.5 text-sm font-bold text-[#3E5B54]">
              <li>
                <a
                  href="mailto:ask@clidemy.com"
                  className="inline-flex items-center gap-2 hover:text-[#1E6F4E]"
                >
                  <Mail className="w-4 h-4 text-[#38B86D]" aria-hidden="true" />
                  <span>ask@clidemy.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://clidemy.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#1E6F4E]"
                >
                  <Globe className="w-4 h-4 text-[#59C3F7]" aria-hidden="true" />
                  <span>clidemy.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/results?search_query=CliDemy+The+Climate+Academy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#1E6F4E]"
                >
                  <Youtube className="w-4 h-4 text-[#FF7E67]" aria-hidden="true" />
                  <span>CliDemy on YouTube</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-bold text-[#4A665F]">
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
