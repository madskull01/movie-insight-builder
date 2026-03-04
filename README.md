# 🎬 AI Movie Insight Builder

A full-stack web application that provides AI-powered movie insights, including movie details, cast information, and audience sentiment analysis.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## ✨ Features

- **Movie Search**: Enter any IMDb ID to fetch movie details
- **Movie Details**: Display title, poster, cast, rating, year, runtime, genre, and plot
- **AI Sentiment Analysis**: Analyze audience reviews and provide:
  - Overall sentiment classification (positive/mixed/negative)
  - AI-generated summary of audience reactions
  - Score indicator with visual progress
  - Key positive and negative points
- **Reviews Display**: Show audience reviews with ratings
- **Responsive Design**: Works perfectly on desktop and mobile
- **Modern UI**: Beautiful dark theme with animations and glassmorphism effects

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (React)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **API**: Next.js API Routes
- **HTTP Client**: Axios
- **Icons**: Lucide React

### Why This Stack?

1. **Next.js**: Provides excellent performance, SEO, and developer experience. The App Router enables modern React patterns and server-side rendering.

2. **TypeScript**: Ensures type safety and better developer experience with IntelliSense and compile-time error checking.

3. **Tailwind CSS**: Enables rapid UI development with utility-first classes and easy customization.

4. **API Routes**: Built-in backend functionality eliminates the need for a separate server.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd movie-insight-builder
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Set up OMDb API key:
```bash
# The app uses a demo API key by default
# For production, create a .env.local file:
echo "OMDB_API_KEY=your_api_key" > .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage

1. Enter an IMDb ID in the search box (e.g., `tt0133093` for The Matrix)
2. Click "Search" or press Enter
3. View the movie details, cast, AI sentiment analysis, and reviews

### Sample IMDb IDs to Try:
- `tt0133093` - The Matrix
- `tt0469641` - The Dark Knight
- `tt4154796` - Avengers: Infinity War
- `tt1049413` - Up

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `OMDB_API_KEY` | OMDb API key for movie data | Demo key included |

Get a free API key from [OMDb API](http://www.omdbapi.com/apikey.aspx)

## 📁 Project Structure

```
movie-insight-builder/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── movie/
│   │   │       └── route.ts     # Movie API endpoint
│   │   ├── globals.css          # Global styles
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Main page
│   ├── components/
│   │   ├── CastList.tsx         # Cast display
│   │   ├── MovieCard.tsx        # Movie details card
│   │   ├── ReviewList.tsx       # Reviews display
│   │   ├── SearchInput.tsx      # Search form
│   │   └── SentimentAnalysis.tsx # AI sentiment display
│   └── types/
│       └── movie.ts             # TypeScript interfaces
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🎨 Design Features

- **Dark Theme**: Modern dark color scheme with red accents
- **Glassmorphism**: Semi-transparent cards with blur effects
- **Animations**: Smooth fade-in and slide-in animations
- **Responsive**: Mobile-first design that scales beautifully
- **Custom Components**: Styled scrollbars, gradient text, skeleton loaders

## 📝 Assumptions

1. **Reviews**: For demonstration purposes, reviews are simulated. In production, they would be fetched from a reviews API or database.

2. **Sentiment Analysis**: The AI sentiment analysis is implemented using a rule-based algorithm. For production, this could be enhanced with actual AI/ML models like OpenAI's GPT.

3. **API Rate Limits**: The demo uses OMDb's free tier which has rate limits. For production, consider using a paid plan or caching strategies.

## 🔬 Future Enhancements

- [ ] Add actual AI-powered sentiment analysis using OpenAI API
- [ ] Implement user authentication
- [ ] Add movie favorites/watchlist functionality
- [ ] Include more detailed cast information
- [ ] Add movie trailers and additional media
- [ ] Implement caching for better performance
- [ ] Add unit and integration tests

## 📄 License

This project is created for the Brew Hiring Assignment and should not be shared publicly.

## 👏 Acknowledgments

- [OMDb API](http://www.omdbapi.com/) for movie data
- [Lucide React](https://lucide.dev/) for icons
- [Tailwind CSS](https://tailwindcss.com/) for styling

