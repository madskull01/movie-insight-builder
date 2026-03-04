import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Movie Insight Builder | AI-Powered Movie Analytics",
  description: "Discover movie insights with AI intelligence. Enter an IMDb ID to get comprehensive movie details, cast information, and AI-analyzed audience sentiment.",
  keywords: ["movie", "imdb", "ai", "sentiment analysis", "film analytics", "movie reviews"],
  authors: [{ name: "Brew Hiring Assignment" }],
  openGraph: {
    title: "Movie Insight Builder",
    description: "AI-Powered Movie Analytics",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

