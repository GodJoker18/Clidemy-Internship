import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MeetRiyaSection from './components/MeetRiyaSection';
import LearningWorldsSection from './components/LearningWorldsSection';
import PlayAndLearnSection from './components/PlayAndLearnSection';
import VideoLearningSection from './components/VideoLearningSection';
import MissionsSection from './components/MissionsSection';
import ParentsSection from './components/ParentsSection';
import Footer from './components/Footer';

export default function App() {
  const [ageStage, setAgeStage] = useState('early');

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-[#1E3A34]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#1E3A34] focus:text-white focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar ageStage={ageStage} onChangeAgeStage={setAgeStage} />

      <main id="main-content" className="flex-1">
        <HeroSection ageStage={ageStage} onChangeAgeStage={setAgeStage} />
        <MeetRiyaSection ageStage={ageStage} />
        <LearningWorldsSection ageStage={ageStage} />
        <PlayAndLearnSection ageStage={ageStage} onChangeAgeStage={setAgeStage} />
        <VideoLearningSection />
        <MissionsSection />
        <ParentsSection />
      </main>

      <Footer />
    </div>
  );
}
