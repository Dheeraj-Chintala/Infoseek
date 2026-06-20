import type { Document } from '../types';
import documents from '../data/documents.json';

const simulateDelay = (ms: number = 200): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const highlightText = (text: string, query: string): string => {
  if (!query.trim()) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
};

const calculateRelevance = (doc: Document, query: string): number => {
  const q = query.toLowerCase();
  let score = 0;

  if (doc.title.toLowerCase().includes(q)) {
    score += 50;
    if (doc.title.toLowerCase().startsWith(q)) score += 20;
  }
  if (doc.description.toLowerCase().includes(q)) score += 30;
  doc.tags.forEach((tag) => {
    if (tag.toLowerCase().includes(q)) score += 15;
    if (tag.toLowerCase() === q) score += 10;
  });
  if (doc.category.toLowerCase().includes(q)) score += 10;

  score += doc.relevance * 0.3;
  return Math.round(score);
};

export const searchDocuments = async (
  query: string,
  options?: { pageSize?: number }
): Promise<{
  results: (Document & { score: number })[];
  total: number;
}> => {
  await simulateDelay(Math.random() * 200 + 100);

  const { pageSize = 30 } = options || {};

  let results: (Document & { score: number })[];

  if (!query.trim()) {
    results = (documents as Document[]).map((doc) => ({ ...doc, score: doc.relevance }));
  } else {
    results = (documents as Document[])
      .map((doc) => ({ ...doc, score: calculateRelevance(doc, query) }))
      .filter((doc) => doc.score > 30)
      .sort((a, b) => b.score - a.score);
  }

  return {
    results: results.slice(0, pageSize),
    total: results.length,
  };
};
