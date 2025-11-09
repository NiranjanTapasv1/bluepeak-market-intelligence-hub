import type { ResearchReport } from './types';
import { updateResearch } from './db';

export async function runResearchAgent(id: string, query: string) {
  try {
    await updateResearch(id, { status: 'in_progress', progress: 10 });

    const now = new Date().toISOString();
    const result: ResearchReport = {
      id,
      job_id: id,
      market_overview: {
        size: 'Sizing TBD',
        growth_rate: 'Growth TBD',
        summary: `Placeholder insight pack for "${query}". Replace with real AI narrative when the research agent ships.`
      },
      competitors: [],
      opportunities: ['Example opportunity'],
      challenges: ['Example risk to monitor'],
      recommendation: {
        decision: 'enter',
        reasoning: 'Placeholder reasoning. Update when real analysis is available.',
        confidence: 'low'
      },
      created_at: now,
      persona: 'analyst',
      sections: [
        {
          id: 'executive-summary',
          title: 'Executive Summary',
          layout: 'rich_text',
          persona: 'consultant',
          items: [
            {
              description:
                `This is temporary filler content summarizing "${query}". Once Sanika ports the real research logic, this block should contain the generated markdown.`
            }
          ]
        }
      ],
      raw_report_markdown:
        '# Placeholder Report\n\nThis will be replaced with the full markdown output once the research agent is connected.',
      sources: [],
      metadata: {
        num_sources_analyzed: 0,
        search_queries_used: [],
        timestamp: now
      },
      confidence_score: 0.2
    };

    await updateResearch(id, {
      status: 'completed',
      progress: 100,
      result
    });
  } catch (err: unknown) {
    console.error('runResearchAgent error', err);
    await updateResearch(id, {
      status: 'error',
      error: err instanceof Error ? err.message : 'Unknown error'
    });
  }
}
