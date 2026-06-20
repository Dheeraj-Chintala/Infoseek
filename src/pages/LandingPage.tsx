import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import SearchBar from '../components/SearchBar';

const QUICK_SEARCHES = [
  'Machine Learning',
  'React',
  'Cybersecurity',
  'TypeScript',
  'Quantum Computing',
  'API Design',
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col">
      {/* Hero — vertically centered */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-16">
        {/* Brand */}
        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 tracking-tight mb-3 animate-in">
          Info<span className="text-blue-500">Seek</span>
        </h1>

        {/* Tagline */}
        <p className="text-gray-500 text-lg mb-10 animate-in" style={{ animationDelay: '0.05s' }}>
          Find information instantly
        </p>

        {/* Search bar — centered and properly sized */}
        <div className="w-full max-w-[580px] animate-in" style={{ animationDelay: '0.1s' }}>
          <SearchBar autoFocus />
        </div>

        {/* Quick search chips */}
        <div className="flex flex-wrap justify-center gap-2 mt-6 max-w-[580px] animate-in" style={{ animationDelay: '0.15s' }}>
          {QUICK_SEARCHES.map((term) => (
            <button
              key={term}
              onClick={() => navigate(`/search?q=${encodeURIComponent(term)}`)}
              className="chip"
            >
              <Search className="w-3 h-3 text-gray-400" />
              {term}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
