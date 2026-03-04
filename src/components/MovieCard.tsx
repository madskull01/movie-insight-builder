'use client';

import { MovieDetails } from '@/types/movie';
import { Star, Calendar, Clock, Film } from 'lucide-react';

interface MovieCardProps {
  movie: MovieDetails;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="glass rounded-2xl overflow-hidden animate-fadeIn">
      <div className="flex flex-col md:flex-row">
        {/* Poster */}
        <div className="w-full md:w-1/3 relative">
          <div className="aspect-[2/3] md:aspect-auto relative overflow-hidden">
            {movie.poster !== '/placeholder-poster.jpg' ? (
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#1f1f1f] flex items-center justify-center">
                <Film className="w-16 h-16 text-gray-600" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:hidden" />
          </div>
        </div>

        {/* Content */}
        <div className="w-full md:w-2/3 p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 gradient-text">
            {movie.title}
          </h1>

          <div className="flex flex-wrap gap-3 mb-6">
            {/* Rating */}
            <div className="flex items-center gap-2 bg-[#1f1f1f] px-3 py-1.5 rounded-full">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-semibold">{movie.rating}</span>
              <span className="text-gray-500 text-sm">/10</span>
            </div>

            {/* Year */}
            <div className="flex items-center gap-2 bg-[#1f1f1f] px-3 py-1.5 rounded-full">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{movie.year}</span>
            </div>

            {/* Runtime */}
            <div className="flex items-center gap-2 bg-[#1f1f1f] px-3 py-1.5 rounded-full">
              <Clock className="w-4 h-4 text-gray-400" />
              <span>{movie.runtime}</span>
            </div>
          </div>

          {/* Genre */}
          <div className="flex flex-wrap gap-2 mb-6">
            {movie.genre.split(', ').map((genre, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-[#2a2a2a] rounded-full text-sm text-gray-300"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Director */}
          <div className="mb-6">
            <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-1">
              Director
            </h3>
            <p className="text-lg font-medium">{movie.director}</p>
          </div>

          {/* Plot */}
          <div>
            <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-2">
              Plot Summary
            </h3>
            <p className="text-gray-300 leading-relaxed">{movie.plot}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

