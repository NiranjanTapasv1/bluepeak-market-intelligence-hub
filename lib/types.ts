export type JobStatus = 
  | 'pending'
  | 'searching_market'
  | 'analyzing_competitors'
  | 'identifying_trends'
  | 'generating_report'
  | 'completed'
  | 'failed';

export interface ResearchJob {
  id: string;
  query: string;
  status: JobStatus;
  progress: number;
  created_at: string;
  completed_at?: string;
  error_message?: string;
}

export interface Competitor {
  name: string;
  estimated_revenue: string;
  strengths: string[];
  weaknesses: string[];
}

export interface MarketOverview {
  size: string;
  growth_rate: string;
  summary: string;
}

export interface Recommendation {
  decision: 'enter' | 'avoid';
  reasoning: string;
  confidence: 'high' | 'medium' | 'low' | number;
}

export type ReportSectionLayout = 'stats' | 'cards' | 'bullets' | 'rich_text';

export interface ReportSectionItem {
  label?: string;
  value?: string;
  description?: string;
  detail?: string;
  badge?: string;
}

export interface ReportSection {
  id: string;
  title: string;
  subtitle?: string;
  layout: ReportSectionLayout;
  persona?: string;
  items: ReportSectionItem[];
}

export interface ReportMetadata {
  num_sources_analyzed: number;
  search_queries_used: string[];
  timestamp: string;
}

export interface ResearchReport {
  id: string;
  job_id: string;
  market_overview: MarketOverview;
  competitors: Competitor[];
  opportunities: string[];
  challenges: string[];
  recommendation: Recommendation;
  created_at: string;
  persona?: 'executive' | 'analyst' | 'student' | 'founder' | string;
  sections?: ReportSection[];
  raw_report_markdown?: string;
  sources?: string[];
  metadata?: ReportMetadata;
  confidence_score?: number;
}
