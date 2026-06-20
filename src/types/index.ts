export interface Document {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readTime: string;
  relevance: number;
  url: string;
  source: string;
}

export interface TrendingTopic {
  id: number;
  label: string;
  icon: string;
  searches: number;
}

export interface PlatformStats {
  documentsIndexed: number;
  searchesProcessed: number;
  avgSearchTime: string;
  activeUsers: number;
  uptime: string;
  dataSourcesConnected: number;
}

export interface SearchTrend {
  date: string;
  searches: number;
  unique: number;
}

export interface CategoryDistribution {
  name: string;
  value: number;
  color: string;
}

export interface PopularSearch {
  term: string;
  count: number;
  trend: 'up' | 'down' | 'stable';
}

export interface PerformanceMetrics {
  avgResponseTime: number;
  p95ResponseTime: number;
  p99ResponseTime: number;
  indexFreshness: number;
  querySuccessRate: number;
  cacheHitRate: number;
}

export interface DailySearch {
  hour: string;
  searches: number;
}

export interface Analytics {
  searchTrends: SearchTrend[];
  categoryDistribution: CategoryDistribution[];
  popularSearches: PopularSearch[];
  performanceMetrics: PerformanceMetrics;
  dailySearches: DailySearch[];
}

export interface AppData {
  trendingTopics: TrendingTopic[];
  stats: PlatformStats;
  searchSuggestions: string[];
  analytics: Analytics;
}

export type SortOption = 'relevance' | 'date' | 'title';
export type CategoryFilter = 'all' | string;
