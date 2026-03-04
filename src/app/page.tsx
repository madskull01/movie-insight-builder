'use client';

import { useState } from 'react';
import axios from 'axios';
import { Film, Sparkles, Github, ExternalLink } from 'lucide-react';
import SearchInput from '@/components/SearchInput';
import MovieCard from '@/components/MovieCard';
import CastList from '@/components/CastList';
import SentimentAnalysis from '@/components/SentimentAnalysis';
import ReviewList from '@/components/ReviewList';
import { MovieData, ApiResponse } from '@/types/movie';

export default function Home() {
  const [movieData, setMovieData] = useState<MovieData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (imdbId: string) => {
    setIsLoading(true);
    setError('');
    setMovieData(null);

    try {
      const response = await axios.get<ApiResponse<MovieData>>(
        `/api/movie?imdbId=${imdbId}`
      );

      if (response.data.success && response.data.data) {
        setMovieData(response.data.data);
      } else {
        setError(response.data.error || 'Failed to fetch movie data');
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.error || 'Failed to connect to server');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#e50914] rounded-lg flex items-center justify-center animate-pulse-glow">
                <Film className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Movie Insight Builder</h1>
                <p className="text-xs text-gray-500">AI-Powered Movie Analytics</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 hover:bg-[#1f1f1f] rounded-lg transition-colors"
              >
                <Github className="w-5 h-5 text-gray-400" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#e50914]/10 via-transparent to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#e50914]/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#e50914]/10 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-[#e50914]" />
              <span className="text-sm text-[#e50914] font-medium">AI-Powered Insights</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Discover Movie Insights with{' '}
              <span className="gradient-text">AI Intelligence</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Enter an IMDb ID to get comprehensive movie details, cast information,
              and AI-analyzed audience sentiment in seconds.
            </p>
          </div>

          <SearchInput onSearch={handleSearch} isLoading={isLoading} />

          {error && (
            <div className="mt-8 max-w-xl mx-auto p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-center">
              <p className="text-red-400">{error}</p>
            </div>
          )}
        </div>
      </section>

      {/* Results Section */}
      {movieData && (
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              <MovieCard movie={movieData.details} />
              <CastList cast={movieData.details.cast} />
              <SentimentAnalysis sentiment={movieData.sentiment} />
              <ReviewList reviews={movieData.reviews} />
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-[#2a2a2a] py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              Built with Next.js & AI • Powered by OMDb API
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>Demo Project for Brew Hiring Assignment</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

