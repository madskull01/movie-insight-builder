'use client';

import { useState, FormEvent } from 'react';
import { Search, Loader2, Film } from 'lucide-react';

interface SearchInputProps {
  onSearch: (imdbId: string) => void;
  isLoading: boolean;
}

export default function SearchInput({ onSearch, isLoading }: SearchInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedValue = inputValue.trim();
    
    if (!trimmedValue) {
      setError('Please enter an IMDb ID');
      return;
    }

    // Clean the input - remove any prefix like https://www.imdb.com/title/
    let cleanId = trimmedValue;
    if (trimmedValue.includes('imdb.com')) {
      const match = trimmedValue.match(/tt\d+/);
      if (match) {
        cleanId = match[0];
      }
    }

    // Validate IMDb ID format (tt followed by 7+ digits)
    const imdbIdRegex = /^tt\d{7,}$/;
    if (!imdbIdRegex.test(cleanId)) {
      setError('Invalid IMDb ID format. Use: tt0000000 (7+ digits)');
      return;
    }

    onSearch(cleanId);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <Search className="absolute left-5 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setError('');
            }}
            placeholder="Enter IMDb ID (e.g., tt0133093)"
            className="w-full px-5 py-4 pl-14 pr-32 bg-[#161616] border border-[#2a2a2a] rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-[#e50914] focus:ring-1 focus:ring-[#e50914] transition-all duration-200"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="absolute right-2 px-6 py-2.5 bg-[#e50914] hover:bg-[#f40612] disabled:bg-gray-600 text-white font-semibold rounded-full transition-all duration-200 flex items-center gap-2 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Searching...</span>
              </>
            ) : (
              <>
                <Film className="w-4 h-4" />
                <span>Search</span>
              </>
            )}
          </button>
        </div>
        
        {error && (
          <p className="mt-3 text-red-500 text-sm animate-fadeIn">{error}</p>
        )}
      </form>

      {/* Sample IDs */}
      <div className="mt-6 text-center">
        <p className="text-gray-500 text-sm mb-3">Try these IMDb IDs:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {['tt0133093', 'tt0469641', 'tt4154796', 'tt1049413'].map((id) => (
            <button
              key={id}
              onClick={() => {
                setInputValue(id);
                setError('');
              }}
              disabled={isLoading}
              className="px-3 py-1.5 bg-[#1f1f1f] hover:bg-[#2a2a2a] rounded-full text-sm text-gray-400 hover:text-white transition-colors disabled:opacity-50"
            >
              {id}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

