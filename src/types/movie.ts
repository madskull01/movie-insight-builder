export interface MovieDetails {
  imdbId: string;
  title: string;
  poster: string;
  year: string;
  rating: string;
  plot: string;
  cast: CastMember[];
  director: string;
  genre: string;
  runtime: string;
}

export interface CastMember {
  name: string;
  character: string;
  image: string;
}

export interface Review {
  title: string;
  content: string;
  rating: number;
  author: string;
  date: string;
}

export interface SentimentAnalysis {
  summary: string;
  classification: 'positive' | 'mixed' | 'negative';
  positivePoints: string[];
  negativePoints: string[];
  overallScore: number;
}

export interface MovieData {
  details: MovieDetails;
  reviews: Review[];
  sentiment: SentimentAnalysis;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

