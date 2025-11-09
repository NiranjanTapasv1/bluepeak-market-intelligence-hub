import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { JobStatus } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getStatusLabel(status: JobStatus): string {
  const labels: Record<JobStatus, string> = {
    pending: 'Initializing research...',
    searching_market: 'Searching for market data',
    analyzing_competitors: 'Analyzing competitors',
    identifying_trends: 'Identifying trends',
    generating_report: 'Generating report',
    completed: 'Research complete!',
    failed: 'Research failed'
  };
  return labels[status];
}

export function getStatusProgress(status: JobStatus): number {
  const progress: Record<JobStatus, number> = {
    pending: 0,
    searching_market: 20,
    analyzing_competitors: 40,
    identifying_trends: 60,
    generating_report: 80,
    completed: 100,
    failed: 0
  };
  return progress[status];
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}
