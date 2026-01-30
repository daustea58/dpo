import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Zap, Shield, Target, Skull } from 'lucide-react';

const SkillSet = ({ data }) => {
  const skillColors = [
    { bg: 'from-green-600 to-green-800', badge: 'bg-green-500', icon: Zap },
    { bg: 'from-yellow-600 to-yellow-800', badge: 'bg-yellow-500', icon: Shield },
    { bg: 'from-red-600 to-red-800', badge: 'bg-red-500', icon: Target },
    { bg: 'from-purple-600 to-purple-800', badge: 'bg-purple-500', icon: Skull }
  ];

  return (
    <div className="mb-12">
      <div className="flex items-center space-x-3 mb-6">
        <Zap className="text-yellow-500" size={32} />
        <h2 className="text-3xl md:text-4xl font-black text-white">SKILL SET</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.skills.map((skill, index) => {
          const color = skillColors[index];
          const Icon = color.icon;
          return (
            <Card
              key={index}
              className={`bg-gradient-to-br ${color.bg} border-0 p-6 transform hover:scale-105 transition-all duration-300 relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <Badge className={`${color.badge} text-white border-0 text-xs font-bold px-3 py-1`}>
                    {skill.type}
                  </Badge>
                  <Icon size={32} className="text-white opacity-75" />
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-white mb-3">{skill.name}</h3>
                <p className="text-gray-100 text-base md:text-lg leading-relaxed">{skill.description}</p>
                {skill.cooldown && (
                  <p className="text-gray-200 text-sm mt-3 font-semibold">⚡ {skill.cooldown}</p>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default SkillSet;