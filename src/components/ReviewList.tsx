'use client';

import { Review } from '@/types/movie';
import { MessageSquare, Star, User, Calendar } from 'lucide-react';

interface ReviewListProps {
  reviews: Review[];
}

export default function ReviewList({ reviews }: ReviewListProps) {
  const getRatingColor = (rating: number) => {
    if (rating >= 7) return 'text-green-500 bg-green-500/10';
    if (rating >= 5) return 'text-yellow-500 bg-yellow-500/10';
    return 'text-red-500 bg-red-500/10';
  };

  return (
    <div className="glass rounded-2xl p-6 md:p-8 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
      <div className="flex items-center gap-3 mb-6">
        <MessageSquare className="w-6 h-6 text-[#e50914]" />
        <h2 className="text-2xl font-bold">Audience Reviews</h2>
      </div>

      <div className="space-y-4">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="p-5 bg-[#1f1f1f] rounded-xl hover:bg-[#252525] transition-all duration-200"
            style={{ animationDelay: `${0.4 + index * 0.05}s` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-lg">{review.title}</h4>
                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {review.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {review.date}
                  </span>
                </div>
              </div>
              <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${getRatingColor(review.rating)}`}>
                <Star className="w-4 h-4 fill-current" />
                <span className="font-semibold">{review.rating}</span>
                <span className="text-xs opacity-70">/10</span>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">{review.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

