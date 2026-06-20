import { highlightText } from '../utils/search';
import type { Document } from '../types';

interface SearchResultCardProps {
  document: Document & { score: number };
  query: string;
}

export default function SearchResultCard({ document: doc, query }: SearchResultCardProps) {
  const score = Math.min(doc.score, 100);
  
  const badgeStyle = score >= 60 
    ? 'bg-green-50 text-green-700 border-green-200' 
    : score >= 40 
      ? 'bg-amber-50 text-amber-700 border-amber-200' 
      : 'bg-gray-50 text-gray-700 border-gray-200';

  return (
    <div className="group py-3" id={`result-${doc.id}`}>
      <div className="flex items-center gap-2 mb-1.5">
        <span className="text-[13px] text-gray-800 line-clamp-1">{doc.source}</span>
        <span className="text-[13px] text-gray-400">•</span>
        <span className="text-[13px] text-gray-500">{doc.category}</span>
      </div>
      <h3 className="text-[20px] font-medium text-blue-700 mb-1.5 leading-snug group-hover:underline">
        <a href={doc.url} dangerouslySetInnerHTML={{ __html: highlightText(doc.title, query) }} />
      </h3>
      <p
        className="text-[14px] text-gray-600 leading-relaxed line-clamp-2 max-w-[600px] mb-3"
        dangerouslySetInnerHTML={{ __html: highlightText(doc.description, query) }}
      />
      <div className="flex items-center">
        <span className={`inline-flex items-center px-2 py-0.5 rounded border text-[11px] font-bold tracking-wider uppercase ${badgeStyle}`}>
          {score}% Match
        </span>
      </div>
    </div>
  );
}
