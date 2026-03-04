'use client';

import { CastMember } from '@/types/movie';
import { Users } from 'lucide-react';

interface CastListProps {
  cast: CastMember[];
}

export default function CastList({ cast }: CastListProps) {
  return (
    <div className="glass rounded-2xl p-6 md:p-8 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center gap-3 mb-6">
        <Users className="w-6 h-6 text-[#e50914]" />
        <h2 className="text-2xl font-bold">Cast</h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cast.map((member, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-3 bg-[#1f1f1f] rounded-xl hover:bg-[#252525] transition-colors duration-200"
            style={{ animationDelay: `${0.2 + index * 0.05}s` }}
          >
            <div className="flex-shrink-0 w-14 h-14 rounded-full overflow-hidden bg-[#2a2a2a]">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=random&size=100`;
                }}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-sm truncate">{member.name}</p>
              <p className="text-gray-500 text-xs truncate">{member.character}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

