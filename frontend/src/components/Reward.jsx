import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Trophy, DollarSign, Gift } from 'lucide-react';

const Reward = ({ data }) => {
  return (
    <div className="mb-12">
      <div className="flex items-center space-x-3 mb-6">
        <Trophy className="text-yellow-500" size={32} />
        <h2 className="text-3xl md:text-4xl font-black text-white">IMBALAN JIKA DITEMUKAN</h2>
      </div>
      
      <Card className="bg-gradient-to-br from-yellow-600 via-yellow-700 to-yellow-900 border-yellow-600 p-8 md:p-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)] pointer-events-none"></div>
        <div className="relative z-10">
          <Trophy className="mx-auto mb-6 text-yellow-300" size={64} />
          <Badge className="bg-black text-yellow-400 border-0 mb-4 text-lg px-6 py-2 font-bold">
            TOTAL HADIAH
          </Badge>
          <h3 className="text-5xl md:text-7xl font-black text-white mb-6">{data.reward.main}</h3>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {data.reward.alternatives.map((alt, index) => (
              <div
                key={index}
                className="bg-yellow-800 border-2 border-yellow-500 rounded-lg px-6 py-3 transform hover:scale-110 transition-all duration-300"
              >
                <p className="text-white text-lg font-bold">{alt}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Reward;