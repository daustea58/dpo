import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Gamepad2, TrendingDown, Users, MessageSquare } from 'lucide-react';

const GameTraits = ({ data }) => {
  const icons = [Gamepad2, TrendingDown, Users, MessageSquare];
  
  return (
    <div className="mb-12">
      <div className="flex items-center space-x-3 mb-6">
        <Gamepad2 className="text-blue-500" size={32} />
        <h2 className="text-3xl md:text-4xl font-black text-white">CIRI-CIRI DALAM GAME</h2>
      </div>

      <Card className="bg-gradient-to-br from-blue-900 to-purple-900 border-blue-700 p-8 mb-6">
        <div className="text-center">
          <Badge className="bg-yellow-500 text-black border-0 mb-4 text-lg px-6 py-2 font-bold">
            HERO FAVORIT
          </Badge>
          <h3 className="text-5xl md:text-6xl font-black text-white mb-2">{data.gameTraits.favoriteHero}</h3>
          <p className="text-blue-200 text-lg">Winrate: {data.gameTraits.winrate}</p>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.gameTraits.behaviors.map((behavior, index) => {
          const Icon = icons[index % icons.length];
          return (
            <Card
              key={index}
              className="bg-gray-800 border-gray-700 p-6 hover:bg-gray-750 transform hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-blue-600 p-3 rounded-lg flex-shrink-0">
                  <Icon size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-200 text-base md:text-lg leading-relaxed">{behavior.text}</p>
                  {behavior.quote && (
                    <blockquote className="mt-3 pl-4 border-l-4 border-red-500 text-red-400 italic text-sm md:text-base">
                      {behavior.quote}
                    </blockquote>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default GameTraits;