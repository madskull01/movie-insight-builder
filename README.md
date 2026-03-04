# Movie Insight Builder

A simple web application that lets you search for movies and get detailed insights including cast information, reviews, and AI-powered sentiment analysis.

## What It Does

Enter an IMDb ID (like tt0111161 for The Shawshank Redemption) and the app will show you:
- Movie details (title, year, rating, plot, genre, runtime)
- Cast members
- Sentiment analysis of audience reviews
- Sample reviews with ratings

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open http://localhost:3000 in your browser

## How to Use

1. Enter an IMDb ID in the search box
2. Wait for the results to load
3. Browse through movie details, cast, and reviews

### Finding IMDb IDs

You can find IMDb IDs on IMDb.com. The ID is the alphanumeric code in the URL, like `tt1375666` for Inception.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- OMDb API for movie data

## License

MIT

