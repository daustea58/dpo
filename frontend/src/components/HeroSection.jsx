import React from 'react';
import { MapPin, Users } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

const HeroSection = ({ data }) => {
  return (
    <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 p-8 md:p-12 mb-12 transform hover:scale-[1.02] transition-all duration-300">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Images */}
        <div className="md:col-span-1 space-y-6">
          {/* Main Profile */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <img
              src={data.profileImage}
              alt="Iqoy Profile"
              className="relative w-full aspect-square object-cover rounded-2xl border-4 border-gray-700 shadow-2xl"
            />
            <Badge className="absolute top-4 right-4 bg-red-600 text-white border-0 text-xs font-bold">
              WANTED
            </Badge>
          </div>

          {/* Face Photo */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-red-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <img
              src={data.faceImage}
              alt="Iqoy Face"
              className="relative w-full aspect-square object-cover rounded-2xl border-4 border-gray-700 shadow-2xl"
            />
          </div>
        </div>

        {/* Info */}
        <div className="md:col-span-2 flex flex-col justify-center space-y-6">
          <div>
            <Badge className="bg-red-600 text-white border-0 mb-4 text-sm px-4 py-2">
              BAHAYA TINGGI
            </Badge>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-2 tracking-tight">
              {data.name}
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 font-medium">Alias: {data.alias}</p>
          </div>

          <div className="flex items-center space-x-3 text-gray-300">
            <MapPin className="text-red-500" size={24} />
            <span className="text-lg md:text-xl font-semibold">{data.location}</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-gray-800 rounded-xl p-4 text-center transform hover:scale-105 transition-transform">
              <div className="text-3xl md:text-4xl font-black text-blue-400">{data.stats.friends}</div>
              <div className="text-xs md:text-sm text-gray-400 mt-1">Teman</div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 text-center transform hover:scale-105 transition-transform">
              <div className="text-3xl md:text-4xl font-black text-green-400">{data.stats.together}</div>
              <div className="text-xs md:text-sm text-gray-400 mt-1">Bersama</div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 text-center transform hover:scale-105 transition-transform">
              <div className="text-3xl md:text-4xl font-black text-purple-400">{data.stats.posts}</div>
              <div className="text-xs md:text-sm text-gray-400 mt-1">Postingan</div>
            </div>
          </div>

          {/* Friends Info */}
          <div className="bg-gray-800 rounded-xl p-4 flex items-center space-x-3">
            <Users className="text-blue-400" size={24} />
            <p className="text-gray-300 text-sm md:text-base">
              <span className="font-bold">Berteman dengan</span> {data.friendsWith.join(', ')} dan {data.friendsWith.length + 237} lainnya
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default HeroSection;