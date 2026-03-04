import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { MovieData, MovieDetails, Review, SentimentAnalysis } from '@/types/movie';

// OMDb API base URL - Using free tier API
const OMDB_API_KEY = process.env.OMDB_API_KEY || '4a3b711b';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

// Simulated reviews database for demo purposes
const getSimulatedReviews = (imdbId: string): Review[] => {
  const reviewTemplates: Record<string, Review[]> = {
    default: [
      {
        title: "Amazing movie!",
        content: "This film exceeded all my expectations. The storytelling is brilliant and the performances are outstanding.",
        rating: 9,
        author: "MovieFan2024",
        date: "2024-01-15"
      },
      {
        title: "Great watch",
        content: "Really enjoyed this movie. The direction and cinematography were top-notch.",
        rating: 8,
        author: "CinemaLover",
        date: "2024-01-10"
      },
      {
        title: "Could be better",
        content: "The plot had some issues but overall it was entertaining. Good performances saved it.",
        rating: 6,
        author: "FilmCritic",
        date: "2024-01-05"
      },
      {
        title: "Not impressed",
        content: "Expected more from this. The pacing was slow and the ending was disappointing.",
        rating: 4,
        author: "DisappointedViewer",
        date: "2023-12-28"
      },
      {
        title: "Masterpiece!",
        content: "This is exactly what cinema should be. A truly unforgettable experience that will stay with me.",
        rating: 10,
        author: "MovieEnthusiast",
        date: "2023-12-20"
      }
    ]
  };

  return reviewTemplates.default;
};

// AI-powered sentiment analysis (simulated)
const analyzeSentiment = (reviews: Review[]): SentimentAnalysis => {
  const totalScore = reviews.reduce((sum, r) => sum + r.rating, 0);
  const avgRating = totalScore / reviews.length;
  
  const positiveReviews = reviews.filter(r => r.rating >= 7);
  const mixedReviews = reviews.filter(r => r.rating >= 4 && r.rating < 7);
  const negativeReviews = reviews.filter(r => r.rating < 4);

  let classification: 'positive' | 'mixed' | 'negative';
  if (avgRating >= 7) {
    classification = 'positive';
  } else if (avgRating >= 5) {
    classification = 'mixed';
  } else {
    classification = 'negative';
  }

  const positivePoints = positiveReviews.map(r => 
    r.content.split('.')[0] + '.'
  );
  
  const negativePoints = negativeReviews.map(r => 
    r.content.split('.')[0] + '.'
  );

  const summary = generateSummary(reviews, classification, avgRating);

  return {
    summary,
    classification,
    positivePoints,
    negativePoints,
    overallScore: Math.round(avgRating * 10)
  };
};

const generateSummary = (reviews: Review[], classification: string, avgRating: number): string => {
  const positiveCount = reviews.filter(r => r.rating >= 7).length;
  const negativeCount = reviews.filter(r => r.rating < 5).length;
  
  if (classification === 'positive') {
    return `Audience reception has been overwhelmingly positive with ${positiveCount} out of ${reviews.length} reviews praising the film. Viewers particularly appreciated the storytelling and performances. With an average rating of ${avgRating.toFixed(1)}/10, this movie resonates strongly with audiences.`;
  } else if (classification === 'mixed') {
    return `Reaction has been mixed with audiences divided on various aspects. While ${positiveCount} viewers enjoyed the film, ${negativeCount} expressed concerns. The average rating of ${avgRating.toFixed(1)}/10 suggests a polarizing but generally acceptable experience.`;
  } else {
    return `The audience response indicates negative sentiment with ${negativeCount} out of ${reviews.length} reviews being critical. Viewers noted several concerns regarding plot and execution. With an average rating of ${avgRating.toFixed(1)}/10, this film struggled to connect with its audience.`;
  }
};

// Fetch movie details from OMDb
const fetchMovieDetails = async (imdbId: string): Promise<MovieDetails | null> => {
  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        i: imdbId,
        apikey: OMDB_API_KEY,
        plot: 'full'
      }
    });

    if (response.data.Response === 'False') {
      return null;
    }

    const data = response.data;
    
    // Parse cast
    const cast: { name: string; character: string; image: string }[] = [];
    if (data.Actors) {
      const actors = data.Actors.split(',').map((actor: string) => actor.trim());
      actors.slice(0, 6).forEach((actor: string) => {
        cast.push({
          name: actor,
          character: 'Character',
          image: `https://ui-avatars.com/api/?name=${encodeURIComponent(actor)}&background=random&size=100`
        });
      });
    }

    return {
      imdbId: data.imdbID || imdbId,
      title: data.Title || 'Unknown',
      poster: data.Poster !== 'N/A' ? data.Poster : '/placeholder-poster.jpg',
      year: data.Year || 'N/A',
      rating: data.imdbRating !== 'N/A' ? data.imdbRating : 'N/A',
      plot: data.Plot || 'No plot available.',
      cast,
      director: data.Director || 'Unknown',
      genre: data.Genre || 'Unknown',
      runtime: data.Runtime || 'Unknown'
    };
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const imdbId = searchParams.get('imdbId');

  if (!imdbId) {
    return NextResponse.json(
      { success: false, error: 'IMDb ID is required' },
      { status: 400 }
    );
  }

  // Validate IMDb ID format
  const imdbIdRegex = /^tt\d{7}$/;
  if (!imdbIdRegex.test(imdbId)) {
    return NextResponse.json(
      { success: false, error: 'Invalid IMDb ID format. Use format: tt0000000' },
      { status: 400 }
    );
  }

  try {
    // Fetch movie details
    const details = await fetchMovieDetails(imdbId);
    
    if (!details) {
      return NextResponse.json(
        { success: false, error: 'Movie not found. Please check the IMDb ID.' },
        { status: 404 }
      );
    }

    // Get reviews (simulated for demo)
    const reviews = getSimulatedReviews(imdbId);

    // Perform sentiment analysis
    const sentiment = analyzeSentiment(reviews);

    const movieData: MovieData = {
      details,
      reviews,
      sentiment
    };

    return NextResponse.json({
      success: true,
      data: movieData
    });
  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch movie data. Please try again.' },
      { status: 500 }
    );
  }
}

