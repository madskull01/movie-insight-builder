'use client';

import { SentimentAnalysis as SentimentAnalysisType } from '@/types/movie';
import { Sparkles, ThumbsUp, ThumbsDown, Minus, TrendingUp, TrendingDown } from 'lucide-react';

interface SentimentAnalysisProps {
  sentiment: SentimentAnalysisType;
}

export default function SentimentAnalysis({ sentiment }: SentimentAnalysisProps) {
  const getSentimentConfig = (classification: string) => {
    switch (classification) {
      case 'positive':
        return {
          icon: ThumbsUp,
          color: 'text-green-500',
          bgColor: 'bg-green-500/10',
          borderColor: 'border-green-500/30',
          label: 'Positive',
          gradient: 'from-green-500/20 to-transparent'
        };
      case 'negative':
        return {
          icon: ThumbsDown,
          color: 'text-red-500',
          bgColor: 'bg-red-500/10',
          borderColor: 'border-red-500/30',
          label: 'Negative',
          gradient: 'from-red-500/20 to-transparent'
        };
      default:
        return {
          icon: Minus,
          color: 'text-yellow-500',
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500/30',
          label: 'Mixed',
          gradient: 'from-yellow-500/20 to-transparent'
        };
    }
  };

  const config = getSentimentConfig(sentiment.classification);
  const SentimentIcon = config.icon;

  return (
    <div className="glass rounded-2xl p-6 md:p-8 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-[#e50914]" />
          <h2 className="text-2xl font-bold">AI Sentiment Analysis</h2>
        </div>

        {/* Sentiment Badge */}
        <div className={`flex items-center gap-2 px-4 py-2 ${config.bgColor} ${config.borderColor} border rounded-full`}>
          <SentimentIcon className={`w-5 h-5 ${config.color}`} />
          <span className={`font-semibold ${config.color}`}>{config.label}</span>
        </div>
      </div>

      {/* Score Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400">Audience Score</span>
          <span className="text-2xl font-bold">{sentiment.overallScore}%</span>
        </div>
        <div className="h-3 bg-[#1f1f1f] rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${
              sentiment.classification === 'positive'
                ? 'bg-gradient-to-r from-green-500 to-green-400'
                : sentiment.classification === 'negative'
                ? 'bg-gradient-to-r from-red-500 to-red-400'
                : 'bg-gradient-to-r from-yellow-500 to-yellow-400'
            }`}
            style={{ width: `${sentiment.overallScore}%` }}
          />
        </div>
      </div>

      {/* AI Summary */}
      <div className="mb-8 p-5 bg-[#1f1f1f] rounded-xl border border-[#2a2a2a]">
        <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          AI Summary
        </h3>
        <p className="text-gray-300 leading-relaxed">{sentiment.summary}</p>
      </div>

      {/* Positive & Negative Points */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Positive Points */}
        {sentiment.positivePoints.length > 0 && (
          <div className="p-5 bg-green-500/5 rounded-xl border border-green-500/20">
            <h3 className="text-green-400 font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              What Viewers Liked
            </h3>
            <ul className="space-y-3">
              {sentiment.positivePoints.slice(0, 3).map((point, index) => (
                <li key={index} className="text-gray-300 text-sm flex items-start gap-2">
                  <span className="text-green-500">•</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Negative Points */}
        {sentiment.negativePoints.length > 0 && (
          <div className="p-5 bg-red-500/5 rounded-xl border border-red-500/20">
            <h3 className="text-red-400 font-semibold mb-4 flex items-center gap-2">
              <TrendingDown className="w-5 h-5" />
              Concerns Raised
            </h3>
            <ul className="space-y-3">
              {sentiment.negativePoints.slice(0, 3).map((point, index) => (
                <li key={index} className="text-gray-300 text-sm flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

