import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Loader2 } from 'lucide-react';

const SUGGESTIONS = [
  "machine learning algorithms",
  "machine learning tutorial",
  "machine learning vs deep learning",
  "react hooks best practices",
  "react performance optimization",
  "typescript advanced types",
  "typescript generics",
  "quantum computing explained",
  "cybersecurity best practices",
  "blockchain technology",
  "data visualization techniques",
  "web development trends",
  "cloud computing architecture",
  "artificial intelligence ethics",
  "devops pipeline automation",
  "responsive design patterns",
  "API design best practices",
  "microservices architecture",
  "natural language processing",
  "rust programming language",
];

interface SearchBarProps {
  initialQuery?: string;
  autoFocus?: boolean;
  onSearch?: (query: string) => void;
}

export default function SearchBar({ initialQuery = '', autoFocus = false, onSearch }: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [isSearching, setIsSearching] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => { setQuery(initialQuery); }, [initialQuery]);

  useEffect(() => {
    if (query.trim().length >= 2) {
      const q = query.toLowerCase();
      const matches = SUGGESTIONS.filter(s => s.toLowerCase().includes(q)).slice(0, 5);
      setSuggestions(matches);
      setShowSuggestions(matches.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
    setActiveIndex(-1);
  }, [query]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const doSearch = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setIsSearching(true);
    setShowSuggestions(false);
    if (onSearch) {
      onSearch(trimmed);
    } else {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    }
    setTimeout(() => setIsSearching(false), 200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(prev => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        setQuery(suggestions[activeIndex]);
        doSearch(suggestions[activeIndex]);
      } else {
        doSearch(query);
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <div className="search-box">
        {isSearching ? (
          <Loader2 className="w-[18px] h-[18px] text-blue-500 animate-spin shrink-0" />
        ) : (
          <Search className="w-[18px] h-[18px] text-gray-400 shrink-0" />
        )}

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          placeholder="Search for anything..."
          autoFocus={autoFocus}
          className="flex-1 min-w-0 bg-transparent outline-none text-gray-900 placeholder-gray-400 text-[15px]"
          id="search-input"
        />

        <button
          onClick={() => doSearch(query)}
          disabled={!query.trim()}
          className="w-24 h-9 rounded-full bg-blue-500 text-white text-[15px] font-medium flex items-center justify-center hover:bg-blue-600 disabled:opacity-25 disabled:cursor-not-allowed transition-colors active:scale-[0.97] shrink-0"
          id="search-button"
        >
          Search
        </button>
      </div>

      {/* Suggestions */}
      {showSuggestions && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-lg shadow-gray-900/5 overflow-hidden z-50">
          {suggestions.map((s, i) => (
            <button
              key={s}
              onClick={() => { setQuery(s); doSearch(s); }}
              className={`suggestion-item w-full flex items-center gap-3 px-5 py-3 text-left text-sm text-gray-600 ${i === activeIndex ? 'active' : ''}`}
            >
              <Search className="w-3.5 h-3.5 text-gray-300 shrink-0" />
              <span>{s}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
