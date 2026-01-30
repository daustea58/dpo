import React, { useEffect, useState } from 'react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { AlertCircle, MapPin, Users, Trophy, Zap, Shield, Target, Skull } from 'lucide-react';
import { mockData } from '../data/mock';
import HeroSection from '../components/HeroSection';
import PhysicalTraits from '../components/PhysicalTraits';
import GameTraits from '../components/GameTraits';
import SkillSet from '../components/SkillSet';
import OnlineIdentity from '../components/OnlineIdentity';
import DangerousHabits from '../components/DangerousHabits';
import Reward from '../components/Reward';
import Procedure from '../components/Procedure';
import WhatsAppButton from '../components/WhatsAppButton';
import AnimatedBackground from '../components/AnimatedBackground';
import ScrollReveal from '../components/ScrollReveal';

const Home = () => {
  const [data, setData] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      setData(mockData);
      setIsLoaded(true);
    }, 300);
  }, []);

  if (!isLoaded || !data) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center">
        <div className="text-white text-2xl font-bold animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Warning Banner */}
      <div className="bg-red-600 text-white py-4 px-6 text-center font-bold text-lg md:text-xl animate-pulse">
        <AlertCircle className="inline-block mr-2 mb-1" size={24} />
        🚨🚨 PENGUMUMAN PENTING 🚨🚨
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
            DPO – DICARI PAKEK OTAK
          </h1>
          <div className="h-1 w-32 bg-red-600 mx-auto rounded-full"></div>
        </div>

        {/* Hero Section */}
        <HeroSection data={data} />

        {/* Physical Traits */}
        <PhysicalTraits data={data} />

        {/* Game Traits */}
        <GameTraits data={data} />

        {/* Skill Set */}
        <SkillSet data={data} />

        {/* Online Identity */}
        <OnlineIdentity data={data} />

        {/* Dangerous Habits */}
        <DangerousHabits data={data} />

        {/* Reward */}
        <Reward data={data} />

        {/* Procedure */}
        <Procedure data={data} />
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p className="text-sm">⚠️ Disclaimer: Ini adalah konten satir dan humor. Tidak ada maksud untuk menyinggung siapapun.</p>
          <p className="text-xs mt-2">© 2025 DPO Mobile Legends. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;