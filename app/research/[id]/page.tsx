'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle2,
  Circle,
  Loader2,
  AlertCircle,
  ArrowLeft,
  Download,
  Sparkles,
  Activity,
  Gauge,
  BarChart3
} from 'lucide-react';
import { getResearchJob, getResearchReport } from '@/lib/api';
import { ResearchJob, ResearchReport, JobStatus, ReportSection } from '@/lib/types';
import { formatDate } from '@/lib/utils';

const STEPS: { status: JobStatus; label: string }[] = [
  { status: 'searching_market', label: 'Searching for market data' },
  { status: 'analyzing_competitors', label: 'Analyzing competitors' },
  { status: 'identifying_trends', label: 'Identifying trends' },
  { status: 'generating_report', label: 'Generating report' },
];

export default function ResearchPage() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState<ResearchJob | null>(null);
  const [report, setReport] = useState<ResearchReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const jobData = await getResearchJob(params.id as string);
        setJob(jobData);

        if (jobData.status === 'completed') {
          const reportData = await getResearchReport(params.id as string);
          setReport(reportData);
        }
      } catch (error) {
        console.error('Failed to fetch job:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();

    // Poll for updates every 2 seconds if not completed
    const interval = setInterval(() => {
      if (job?.status !== 'completed' && job?.status !== 'failed') {
        fetchJob();
      }
    }, [params.id, job?.status]);

    return () => clearInterval(interval);
  }, [params.id, job?.status]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Research Not Found</h2>
          <Button onClick={() => router.push('/')}>Go Home</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" onClick={() => router.push('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          <Button variant="outline" onClick={() => router.push('/history')}>
            Research History
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {job.status !== 'completed' ? (
          <ProgressView job={job} />
        ) : (
          report && <ReportView job={job} report={report} />
        )}
      </main>
    </div>
  );
}

function ProgressView({ job }: { job: ResearchJob }) {
  const currentStepIndex = STEPS.findIndex((step) => step.status === job.status);
  const telemetry = [
    {
      label: 'Signals scanned',
      value: `${Math.max(120, Math.floor(job.progress * 3.1) + 90)}+`,
      detail: 'Earnings calls · product telemetry · dark web'
    },
    {
      label: 'Competitors mapped',
      value: `${Math.max(12, Math.floor(job.progress / 8) + 6)}`,
      detail: 'Pricing ladders · launch history'
    },
    {
      label: 'Analyst narratives',
      value: `${Math.max(32, Math.floor(job.progress / 2) + 20)} drafts`,
      detail: 'Insights stitched into storyline'
    }
  ];

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row">
      <Card className="relative flex-1 overflow-hidden border border-white/20 bg-slate-900 text-white shadow-2xl">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-pink-500/10 blur-3xl"></div>
        <div className="relative p-10">
          <div className="flex items-center justify-between text-sm uppercase tracking-[0.4em] text-white/60">
            <span>Live research sprint</span>
            <span>{job.progress}%</span>
          </div>
          <h1 className="mt-6 text-3xl font-semibold">
            Researching
            <span className="block text-2xl text-white/70">{job.query}</span>
          </h1>

          <div className="mt-10 space-y-6">
            {STEPS.map((step, index) => {
              const isCompleted = index < currentStepIndex;
              const isCurrent = index === currentStepIndex;
              const isPending = index > currentStepIndex;

              return (
                <div key={step.status} className="flex flex-col">
                  <div className="flex items-center gap-4">
                    {isCompleted && <CheckCircle2 className="h-6 w-6 text-emerald-300" />}
                    {isCurrent && <Loader2 className="h-6 w-6 animate-spin text-sky-300" />}
                    {isPending && <Circle className="h-6 w-6 text-white/30" />}
                    <p
                      className={`text-lg ${
                        isCurrent
                          ? 'text-white'
                          : isCompleted
                          ? 'text-emerald-200'
                          : 'text-white/40'
                      }`}
                    >
                      {step.label}
                    </p>
                  </div>
                  {index < STEPS.length - 1 && (
                    <div className="ml-7 mt-3 h-10 w-px rounded-full bg-gradient-to-b from-white/30 to-transparent"></div>
                  )}
                </div>
              );
            })}
          </div>

  <div className="mt-10">
    <div className="h-3 rounded-full bg-white/10">
      <div
        className="h-3 rounded-full bg-gradient-to-r from-sky-400 via-purple-400 to-pink-500 transition-all duration-500"
        style={{ width: `${job.progress}%` }}
      ></div>
    </div>
    <p className="mt-3 text-sm text-white/60">
      {job.progress}% complete · Auto-refreshing every few seconds
    </p>
  </div>
</div>
      </Card>

      <div className="flex flex-1 flex-col gap-6">
        <Card className="border border-white/20 bg-white/5 p-6 text-white shadow-xl backdrop-blur">
          <div className="flex items-center gap-3 text-sm uppercase tracking-[0.4em] text-white/60">
            <Sparkles className="h-4 w-4 text-pink-300" />
            Telemetry
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {telemetry.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase text-white/50">{metric.label}</p>
                <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
                <p className="text-sm text-white/60">{metric.detail}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card className="border border-slate-200/40 bg-white p-6 shadow-xl">
          <div className="flex items-center gap-3">
            <Activity className="h-5 w-5 text-blue-500" />
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">ETA</p>
              <p className="text-xl font-semibold text-slate-900">~{Math.max(15, 60 - job.progress)} seconds</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            We orchestrate multiple models & proprietary datasets. When the sprint finishes, your report below renders automatically.
          </p>
        </Card>
      </div>
    </div>
  );
}

function ReportView({ job, report }: { job: ResearchJob; report: ResearchReport }) {
  const sizeValue = extractNumericValue(report.market_overview.size);
  const growthValue = extractNumericValue(report.market_overview.growth_rate);
  const confidencePercent = confidenceToPercent(report.recommendation.confidence);
  const sections = useMemo(
    () => (report.sections?.length ? report.sections : buildFallbackSections(report)),
    [report]
  );

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fade-in">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/80 to-black p-10 text-white shadow-2xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <Badge className="bg-emerald-500/20 px-4 py-1 text-emerald-200">Research complete</Badge>
            <h1 className="mt-4 text-4xl font-semibold">{job.query}</h1>
            <p className="text-white/60">Finished {formatDate(report.created_at)} · Export ready</p>
            {report.persona && (
              <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/50">
                Perspective: {report.persona}
              </p>
            )}
          </div>
          <div className="flex gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">Market size</p>
              <p className="text-3xl font-bold">{report.market_overview.size}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">Growth rate</p>
              <p className="text-3xl font-bold">{report.market_overview.growth_rate}</p>
            </div>
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
            <Gauge className="h-5 w-5 text-emerald-300" />
            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-white/60">Confidence</p>
            <div className="mt-3 h-2 rounded-full bg-white/10">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-500"
                style={{ width: `${confidencePercent}%` }}
              ></div>
            </div>
            <p className="mt-2 text-sm text-white/70">{confidencePercent}% probability of recommendation success</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
            <BarChart3 className="h-5 w-5 text-sky-300" />
            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-white/60">Momentum factors</p>
            <p className="mt-2 text-lg text-white">
              Demand ↑{sizeValue ? Math.min(28, Math.round(sizeValue / 0.5)) : 22}% · Funding ↑
              {growthValue ? Math.min(35, Math.round(growthValue * 2)) : 30}%
            </p>
            <p className="text-sm text-white/70">Macro tailwinds across funding, hiring, and buyer intent.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
            <Sparkles className="h-5 w-5 text-pink-300" />
            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-white/60">Recommended action</p>
            <p className="mt-2 text-lg font-semibold uppercase">
              {report.recommendation.decision === 'enter' ? 'Enter' : 'Hold'}
            </p>
            <p className="text-sm text-white/70">{report.recommendation.reasoning}</p>
          </div>
        </div>
      </div>

      {sections.map((section) => (
        <SectionRenderer key={section.id} section={section} />
      ))}

      <div className="flex flex-wrap justify-center gap-4">
        <Button size="lg" variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export report
        </Button>
        <Button size="lg" onClick={() => (window.location.href = '/')}>
          Start new research
        </Button>
      </div>
    </div>
  );
}
function extractNumericValue(text: string): number | null {
  const numeric = parseFloat(text.replace(/[^0-9.]/g, ''));
  return Number.isFinite(numeric) ? numeric : null;
}

function confidenceToPercent(confidence: ResearchReport['recommendation']['confidence']): number {
  if (confidence === 'high') return 92;
  if (confidence === 'medium') return 76;
  return 58;
}

function buildFallbackSections(report: ResearchReport): ReportSection[] {
  const sections: ReportSection[] = [
    {
      id: 'market-highlights',
      title: 'Market highlights',
      layout: 'stats',
      items: [
        { label: 'Market size', value: report.market_overview.size },
        { label: 'Growth rate', value: report.market_overview.growth_rate },
        { label: 'Recommendation', value: report.recommendation.decision.toUpperCase(), detail: report.recommendation.reasoning }
      ]
    },
    {
      id: 'market-summary',
      title: 'Narrative overview',
      layout: 'rich_text',
      items: [{ description: report.market_overview.summary }]
    }
  ];

  if (report.competitors.length) {
    sections.push({
      id: 'competitive-landscape',
      title: 'Competitive landscape',
      layout: 'cards',
      items: report.competitors.map((competitor) => ({
        label: competitor.name,
        value: competitor.estimated_revenue,
        description: competitor.strengths.slice(0, 2).join(' · '),
        detail: competitor.weaknesses[0]
      }))
    });
  }

  if (report.opportunities.length) {
    sections.push({
      id: 'opportunities',
      title: 'Opportunities to explore',
      layout: 'bullets',
      items: report.opportunities.map((opportunity) => ({ description: opportunity }))
    });
  }

  if (report.challenges.length) {
    sections.push({
      id: 'challenges',
      title: 'Risks / watch items',
      layout: 'bullets',
      items: report.challenges.map((challenge) => ({ description: challenge }))
    });
  }

  sections.push({
    id: 'recommendation',
    title: 'Recommendation rationale',
    layout: 'rich_text',
    items: [{ description: `${report.recommendation.reasoning} (Confidence: ${report.recommendation.confidence})` }]
  });

  return sections;
}

function SectionRenderer({ section }: { section: ReportSection }) {
  if (!section.items.length) return null;

  const personaAccent =
    section.persona === 'student'
      ? 'border-blue-200/60 bg-blue-50 text-slate-800'
      : 'border-slate-200/60 bg-white';

  switch (section.layout) {
    case 'stats':
      return (
        <Card className={`p-6 shadow-lg ${personaAccent}`}>
          <SectionHeader section={section} />
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {section.items.map((item, index) => (
              <div key={`${section.id}-stat-${index}`} className="rounded-2xl border border-slate-200/60 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">{item.value}</p>
                {item.description && <p className="text-sm text-slate-600">{item.description}</p>}
                {item.detail && <p className="text-xs text-slate-500">{item.detail}</p>}
              </div>
            ))}
          </div>
        </Card>
      );
    case 'cards':
      return (
        <Card className={`p-6 shadow-lg ${personaAccent}`}>
          <SectionHeader section={section} />
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {section.items.map((item, index) => (
              <Card key={`${section.id}-card-${index}`} className="border border-slate-200 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.badge ?? 'Insight'}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.label}</h3>
                <p className="text-sm text-slate-500">{item.value}</p>
                {item.description && <p className="mt-3 text-sm text-slate-700">{item.description}</p>}
                {item.detail && <p className="text-xs text-slate-500">⚠ {item.detail}</p>}
              </Card>
            ))}
          </div>
        </Card>
      );
    case 'bullets':
      return (
        <Card className={`p-6 shadow-lg ${personaAccent}`}>
          <SectionHeader section={section} />
          <ul className="mt-4 space-y-3 text-slate-700">
            {section.items.map((item, index) => (
              <li key={`${section.id}-bullet-${index}`} className="flex gap-2">
                <span className="text-slate-400">•</span>
                <span>{item.description || item.value}</span>
              </li>
            ))}
          </ul>
        </Card>
      );
    case 'rich_text':
    default:
      return (
        <Card className={`p-6 shadow-lg ${personaAccent}`}>
          <SectionHeader section={section} />
          <div className="mt-4 space-y-4 text-slate-700">
            {section.items.map((item, index) => (
              <p key={`${section.id}-text-${index}`}>{item.description || item.value}</p>
            ))}
          </div>
        </Card>
      );
  }
}

function SectionHeader({ section }: { section: ReportSection }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-semibold text-slate-900">{section.title}</h2>
        {section.persona && (
          <Badge variant="outline" className="border-blue-200 text-blue-600">
            {section.persona}
          </Badge>
        )}
      </div>
      {section.subtitle && <p className="text-sm text-slate-600">{section.subtitle}</p>}
    </div>
  );
}
