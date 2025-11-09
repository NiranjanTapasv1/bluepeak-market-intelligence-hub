import { ResearchJob, ResearchReport, JobStatus } from './types';
import { MOCK_REPORT, MOCK_JOB_COMPLETED, MOCK_HISTORY } from './mockData';

// Toggle this to switch between mock and real API
const USE_MOCK = false;
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const NEXT_API_BASE =
  typeof window === 'undefined'
    ? process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    : '';

// Simulate API delay for realistic testing
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Store simulated job progression in memory
const jobProgress: Record<string, { progress: number; status: string; startTime: number }> = {};

export async function createResearchJob(query: string): Promise<ResearchJob> {
  if (USE_MOCK) {
    await delay(500);
    const id = Math.random().toString(36).substring(7);
    jobProgress[id] = { progress: 0, status: 'searching_market', startTime: Date.now() };
    return {
      id,
      query,
      status: 'searching_market',
      progress: 0,
      created_at: new Date().toISOString()
    };
  }

  const response = await fetch(`${API_BASE}/api/research`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  
  if (!response.ok) throw new Error('Failed to create research job');
  const job: ResearchJob = await response.json();
  await persistHistoryEntry({
    id: job.id,
    query: job.query,
    status: job.status,
    progress: job.progress,
    created_at: job.created_at
  });
  return job;
}

export async function getResearchJob(id: string): Promise<ResearchJob> {
  if (USE_MOCK) {
    await delay(300);
    
    // Simulate progress over time
    if (!jobProgress[id]) {
      jobProgress[id] = { progress: 0, status: 'searching_market', startTime: Date.now() };
    }

    const elapsed = Date.now() - jobProgress[id].startTime;
    const totalDuration = 10000; // 10 seconds total
    const calculatedProgress = Math.min(100, (elapsed / totalDuration) * 100);

    // Update status based on progress
    let status: JobStatus = 'searching_market';
    if (calculatedProgress >= 100) {
      status = 'completed';
    } else if (calculatedProgress >= 80) {
      status = 'generating_report';
    } else if (calculatedProgress >= 60) {
      status = 'identifying_trends';
    } else if (calculatedProgress >= 40) {
      status = 'analyzing_competitors';
    }

    jobProgress[id] = { ...jobProgress[id], progress: calculatedProgress, status };

    return {
      id,
      query: MOCK_JOB_COMPLETED.query,
      status,
      progress: Math.floor(calculatedProgress),
      created_at: new Date(jobProgress[id].startTime).toISOString(),
      completed_at: status === 'completed' ? new Date().toISOString() : undefined
    };
  }

  const response = await fetch(`${API_BASE}/api/research/${id}`);
  if (!response.ok) throw new Error('Failed to fetch research job');
  const job: ResearchJob = await response.json();
  await updateHistoryEntry(job.id, {
    status: job.status,
    progress: job.progress,
    completed_at: job.completed_at ?? null
  });
  return job;
}

export async function getResearchReport(jobId: string): Promise<ResearchReport> {
  if (USE_MOCK) {
    await delay(500);
    return MOCK_REPORT;
  }

  const response = await fetch(`${API_BASE}/api/research/${jobId}/report`);
  if (!response.ok) {
    throw new Error('Report not ready yet');
  }
  const report: ResearchReport = await response.json();
  await updateHistoryEntry(jobId, {
    status: 'completed',
    progress: 100,
    result: report
  });
  return report;
}

export async function getResearchHistory(): Promise<ResearchJob[]> {
  if (USE_MOCK) {
    await delay(400);
    return MOCK_HISTORY;
  }

  const response = await fetch(`${NEXT_API_BASE}/api/research-history`);
  if (!response.ok) throw new Error('Failed to fetch research history');
  return response.json();
}

async function persistHistoryEntry(payload: Partial<ResearchJob> & { id: string }) {
  if (USE_MOCK) return;
  try {
    await fetch(`${NEXT_API_BASE}/api/research-history`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (error) {
    console.error('Failed to persist history entry', error);
  }
}

async function updateHistoryEntry(id: string, values: Record<string, unknown>) {
  if (USE_MOCK) return;
  try {
    await fetch(`${NEXT_API_BASE}/api/research-history/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values)
    });
  } catch (error) {
    console.error('Failed to update history entry', error);
  }
}
