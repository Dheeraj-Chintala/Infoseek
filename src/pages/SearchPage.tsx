import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import SearchResultCard from '../components/SearchResultCard';
import { searchDocuments } from '../utils/search';
import type { Document } from '../types';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [results, setResults] = useState<(Document & { score: number })[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const performSearch = useCallback(async (q: string) => {
    if (!q.trim()) return;
    setIsLoading(true);
    try {
      const data = await searchDocuments(q, { pageSize: 30 });
      setResults(data.results);
      setTotal(data.total);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (query) performSearch(query);
  }, [query, performSearch]);

  const handleSearch = (q: string) => {
    setSearchParams({ q });
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header with Search Bar */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 py-5 w-full flex justify-center">
        <div className="w-full max-w-5xl px-6 sm:px-8 flex items-center gap-6">
          <Link to="/" className="text-[36px] font-extrabold text-gray-900 tracking-tight shrink-0 w-[170px]">
            Info<span className="text-blue-500">Seek</span>
          </Link>
          <div className="flex-1 w-full max-w-[700px]">
            <SearchBar initialQuery={query} onSearch={handleSearch} />
          </div>
        </div>
      </header>

      {/* Results */}
      <div className="w-full flex justify-center pt-[15vh] pb-16">
        <div className="w-full max-w-5xl px-6 sm:px-8">
          <div className="ml-0 sm:ml-[194px] max-w-[700px]">
          {/* Result count */}
          {!isLoading && query && (
            <p className="text-sm text-gray-500 mb-6">
              About {total} results
            </p>
          )}

          {/* Loading */}
          {isLoading && (
            <div className="space-y-8 mt-1">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-2">
                  <div className="skeleton w-3/4 h-[20px]" />
                  <div className="skeleton w-full h-[16px]" />
                  <div className="skeleton w-5/12 h-[16px]" />
                </div>
              ))}
            </div>
          )}

          {/* Results */}
          {!isLoading && results.length > 0 && (
            <div className="space-y-8">
              {results.map((doc) => (
                <div key={doc.id} className="animate-in">
                  <SearchResultCard document={doc} query={query} />
                </div>
              ))}
            </div>
          )}

          {/* No results */}
          {!isLoading && query && results.length === 0 && (
            <div className="py-12">
              <p className="text-gray-600">Your search - <span className="font-semibold text-gray-900">{query}</span> - did not match any documents.</p>
            </div>
          )}

          {/* No query */}
          {!isLoading && !query && (
            <div className="py-12">
              <p className="text-gray-500">Type something to search</p>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
