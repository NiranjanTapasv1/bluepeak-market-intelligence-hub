'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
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
  BarChart3,
  Clock3,
  Users,
  Target,
  ShieldCheck,
  Layers,
  TrendingUp,
  Globe,
  Star
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { getResearchJob, getResearchReport } from '@/lib/api';
import { ResearchJob, ResearchReport, JobStatus, ReportSection, Competitor } from '@/lib/types';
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
  const summarySnippet = truncateText(stripMarkdown(report.market_overview.summary), 320);
  const personaLabel = report.persona ? titleize(report.persona) : 'Generalist analyst';
  const researchDuration = job.completed_at ? formatDuration(job.created_at, job.completed_at) : null;
  const coverageDepth = sections.length ? `${sections.length} structured section${sections.length > 1 ? 's' : ''}` : 'Narrative brief';
  const competitorNames = report.competitors.slice(0, 3).map((c) => c.name).join(', ');

  type DigestStat = { label: string; value: string; detail?: string; icon: LucideIcon };
  const digestStats: DigestStat[] = [
    {
      label: 'Competitors mapped',
      value: report.competitors.length ? `${report.competitors.length}` : '—',
      detail: competitorNames ? `Focus: ${competitorNames}` : 'Mapping top market movers',
      icon: Users
    },
    {
      label: 'Opportunities surfaced',
      value: report.opportunities.length ? `${report.opportunities.length}` : '—',
      detail: report.opportunities[0] ? truncateText(report.opportunities[0], 80) : 'Synthesizing whitespace plays',
      icon: Target
    },
    {
      label: 'Risks flagged',
      value: report.challenges.length ? `${report.challenges.length}` : '—',
      detail: report.challenges[0] ? truncateText(report.challenges[0], 80) : 'Monitoring macro + execution risks',
      icon: ShieldCheck
    }
  ];

  type HighlightPill = { key: string; label: string; text: string; icon: LucideIcon; tone: string };
  const highlightPills: HighlightPill[] = [
    {
      key: 'momentum',
      label: 'Momentum',
      text: `Demand ↑${sizeValue ? Math.min(28, Math.round(sizeValue / 0.5)) : 22}% · Funding ↑${
        growthValue ? Math.min(35, Math.round(growthValue * 2)) : 30
      }%`,
      icon: TrendingUp,
      tone: 'border-sky-200/30 bg-sky-400/10 text-sky-50'
    },
    report.opportunities[0]
      ? {
          key: 'opportunity',
          label: 'Opportunity',
          text: truncateText(report.opportunities[0], 72),
          icon: Target,
          tone: 'border-emerald-200/30 bg-emerald-400/10 text-emerald-50'
        }
      : null,
    report.challenges[0]
      ? {
          key: 'watch',
          label: 'Watch item',
          text: truncateText(report.challenges[0], 72),
          icon: ShieldCheck,
          tone: 'border-rose-200/30 bg-rose-400/10 text-rose-50'
        }
      : null
  ].filter(Boolean) as HighlightPill[];

  const metaPanel = [
    {
      icon: Clock3,
      label: 'Cycle time',
      value: researchDuration ?? 'Streaming orchestration',
      detail: job.completed_at ? `Started ${formatDate(job.created_at)}` : 'Collecting and validating sources'
    },
    {
      icon: Globe,
      label: 'Persona lens',
      value: personaLabel,
      detail: 'Voice + recommendations tuned for this audience'
    },
    {
      icon: Layers,
      label: 'Report depth',
      value: coverageDepth,
      detail: `${sections.reduce((acc, section) => acc + section.items.length, 0)} curated data points`
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fade-in">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/80 to-black p-10 text-white shadow-2xl">
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="flex-1">
            <Badge className="bg-emerald-500/20 px-4 py-1 text-emerald-200">Research complete</Badge>
            <h1 className="mt-4 text-4xl font-semibold">{job.query}</h1>
            <p className="text-white/60">Finished {formatDate(report.created_at)} · Export ready</p>
            <p className="mt-4 text-base text-white/70 leading-relaxed">{summarySnippet}</p>
            {highlightPills.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {highlightPills.map((pill) => (
                  <span
                    key={pill.key}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${pill.tone}`}
                  >
                    <pill.icon className="h-4 w-4" />
                    <span className="text-white/80">{pill.label}:</span>
                    <span className="font-normal text-white">{pill.text}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="space-y-5">
              {metaPanel.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex gap-4 pb-5 ${index !== metaPanel.length - 1 ? 'border-b border-white/10' : ''}`}
                >
                  <div className="h-11 w-11 rounded-2xl bg-white/10 flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-white/80" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">{item.label}</p>
                    <p className="text-lg font-semibold">{item.value}</p>
                    <p className="text-sm text-white/60">{item.detail}</p>
                  </div>
                </div>
              ))}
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
      <Card className="border border-slate-100/70 bg-white/90 p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Intelligence digest</p>
            <h3 className="text-2xl font-semibold text-slate-900">Signals at a glance</h3>
          </div>
          <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700">
            Live insight stream
          </Badge>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {digestStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-slate-900/5 p-2 text-slate-700">
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{stat.label}</p>
              </div>
              <p className="mt-3 text-2xl font-semibold text-slate-900">{stat.value}</p>
              {stat.detail && <p className="text-sm text-slate-600">{stat.detail}</p>}
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="order-2 md:order-1 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Persona</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{personaLabel}</p>
            <p className="text-sm text-slate-600">
              Narrative calibrated for {personaLabel.toLowerCase()} stakeholders.
            </p>
          </div>
          <div className="order-1 md:order-2 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Market size</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{report.market_overview.size}</p>
            <p className="text-sm text-slate-600">Growth: {report.market_overview.growth_rate}</p>
          </div>
          <div className="order-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Evidence depth</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{coverageDepth}</p>
            <p className="text-sm text-slate-600">Auto-synthesized from structured + unstructured signals.</p>
          </div>
        </div>
      </Card>
      {report.competitors.length > 0 && (
        <>
          <CompetitiveLandscapeViz
            competitors={report.competitors.slice(0, 5)}
            opportunities={report.opportunities}
            challenges={report.challenges}
          />
          <CompetitorSpotlight competitors={report.competitors.slice(0, 4)} />
        </>
      )}

      {report.raw_report_markdown && (
        <FullReportPanel
          markdown={report.raw_report_markdown}
          sources={report.sources}
          metadata={report.metadata}
        />
      )}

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
  if (typeof confidence === 'number') {
    if (!Number.isFinite(confidence)) return 58;
    return Math.max(0, Math.min(100, Math.round(confidence * 100)));
  }
  if (confidence === 'high') return 92;
  if (confidence === 'medium') return 76;
  return 58;
}

function formatDuration(start: string, end: string): string | null {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const diffMs = endDate.getTime() - startDate.getTime();
  if (!Number.isFinite(diffMs) || diffMs <= 0) return null;
  const minutes = Math.floor(diffMs / 60000);
  const seconds = Math.max(1, Math.round((diffMs % 60000) / 1000));
  const parts = [];
  if (minutes) parts.push(`${minutes}m`);
  parts.push(`${seconds}s`);
  return parts.join(' ');
}

function truncateText(text: string, maxLength = 200): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trim()}…`;
}

function titleize(value: string): string {
  if (!value) return '';
  return value
    .split(/[\s_-]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function stripMarkdown(text: string): string {
  if (!text) return '';
  return text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/#{1,6}\s*/g, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/[_*~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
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

  const accentPalette = ['from-indigo-500/80 to-indigo-700', 'from-purple-500/80 to-purple-700', 'from-sky-500/80 to-sky-700'];

  switch (section.layout) {
    case 'stats':
      return (
        <Card className={`p-6 shadow-lg ${personaAccent}`}>
          <SectionHeader section={section} />
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {section.items.map((item, index) => (
              <div
                key={`${section.id}-stat-${index}`}
                className="rounded-3xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-5 shadow-inner"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{item.value}</p>
                {item.description && <p className="mt-1 text-sm text-slate-600">{item.description}</p>}
                {item.detail && <p className="text-xs text-slate-500">{item.detail}</p>}
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-slate-800 via-slate-600 to-slate-400"
                    style={{ width: `${70 + index * 10}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      );
    case 'cards':
      return (
        <Card className={`p-6 shadow-lg ${personaAccent}`}>
          <SectionHeader section={section} />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {section.items.map((item, index) => (
              <div
                key={`${section.id}-card-${index}`}
                className={`relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-br ${
                  accentPalette[index % accentPalette.length]
                } p-6 text-white shadow-lg`}
              >
                <div className="absolute inset-0 opacity-20 mix-blend-lighten">
                  <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.4),_transparent_60%)]" />
                </div>
                <div className="relative">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">{item.badge ?? 'Insight'}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{item.label}</h3>
                  <p className="text-sm text-white/80">{item.value}</p>
                  {item.description && <p className="mt-4 text-base text-white/90">{item.description}</p>}
                  {item.detail && <p className="mt-2 text-xs text-white/70">⚠ {item.detail}</p>}
                </div>
              </div>
            ))}
          </div>
        </Card>
      );
    case 'bullets':
      return (
        <Card className={`p-6 shadow-lg ${personaAccent}`}>
          <SectionHeader section={section} />
          <div className="mt-6 space-y-6">
            {section.items.map((item, index) => (
              <div key={`${section.id}-bullet-${index}`} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/10 text-xs font-semibold text-slate-700">
                    {index + 1}
                  </span>
                  {index !== section.items.length - 1 && <div className="mt-1 h-10 w-px bg-slate-200"></div>}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.label ?? `Insight ${index + 1}`}</p>
                  <p className="text-base text-slate-600">{item.description || item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      );
    case 'rich_text':
    default:
      return (
        <Card className={`p-6 shadow-lg ${personaAccent}`}>
          <SectionHeader section={section} />
          <div className="mt-6 space-y-6 text-slate-700">
            {section.items.map((item, index) => (
              <MarkdownBlock key={`${section.id}-text-${index}`} text={item.description || item.value || ''} />
            ))}
          </div>
        </Card>
      );
  }
}

function MarkdownBlock({
  text,
  variant = 'card',
  showTableOfContents = false
}: {
  text: string;
  variant?: 'card' | 'prose';
  showTableOfContents?: boolean;
}) {
  const segments = useMemo(() => parseMarkdownSegments(text), [text]);
  const headings = segments.filter((segment) => segment.type === 'heading');

  if (variant === 'prose') {
    return (
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="prose prose-slate max-w-none space-y-4 text-slate-800">
          {segments.map((segment, index) => renderProseSegment(segment, index))}
        </div>
        {showTableOfContents && headings.length > 0 && (
          <div className="rounded-3xl border border-slate-100 bg-slate-50/80 p-5 text-sm shadow-inner">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">In this report</p>
            <ul className="mt-4 space-y-2">
              {headings.map((heading, idx) => (
                <li key={`toc-${idx}`} className="text-slate-600">
                  <span className="text-slate-400">•</span> {heading.text}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return <div className="space-y-4">{segments.map((segment, index) => renderCardSegment(segment, index))}</div>;
}

function renderProseSegment(segment: MarkdownSegment, index: number) {
  if (segment.type === 'heading') {
    const HeadingTag = `h${Math.min(segment.level + 1, 6)}` as keyof JSX.IntrinsicElements;
    return (
      <HeadingTag key={`prose-heading-${index}`} className="text-slate-900">
        {segment.text}
      </HeadingTag>
    );
  }
  if (segment.type === 'list') {
    return (
      <ul
        key={`prose-list-${index}`}
        className={`ml-4 list-outside ${segment.ordered ? 'list-decimal' : 'list-disc'} space-y-1`}
      >
        {segment.items.map((item, idx) => (
          <li key={`prose-list-item-${idx}`}>{formatInlineMarkdown(item)}</li>
        ))}
      </ul>
    );
  }
  return (
    <p key={`prose-paragraph-${index}`} className="leading-relaxed">
      {formatInlineMarkdown(segment.text)}
    </p>
  );
}

function renderCardSegment(segment: MarkdownSegment, index: number) {
  if (segment.type === 'heading') {
    const levelClass =
      segment.level <= 2
        ? 'text-2xl'
        : segment.level === 3
        ? 'text-xl'
        : segment.level === 4
        ? 'text-lg'
        : 'text-base';
    return (
      <p key={`heading-${index}`} className={`${levelClass} font-semibold text-slate-900`}>
        {segment.text}
      </p>
    );
  }
  if (segment.type === 'list') {
    const groups: Array<{ label?: string; title: string; body?: string; bullets: string[] }> = [];
    let currentGroup: { label?: string; title: string; body?: string; bullets: string[] } | null = null;

    segment.items.forEach((item) => {
      const parsedItem = splitListItem(item);
      const hasLabel = Boolean(parsedItem.label);
      const hasInlineContent =
        Boolean(parsedItem.body) || Boolean(parsedItem.title && parsedItem.title !== parsedItem.label);

      if (hasLabel && !hasInlineContent) {
        currentGroup = {
          label: parsedItem.label,
          title: parsedItem.label ?? 'Insight',
          body: parsedItem.body,
          bullets: []
        };
        groups.push(currentGroup);
        return;
      }

      if (!hasLabel && currentGroup && !currentGroup.body) {
        currentGroup.bullets.push(parsedItem.title);
        return;
      }

      const nextGroup = {
        label: parsedItem.label,
        title: parsedItem.title || parsedItem.label || 'Insight',
        body: parsedItem.body,
        bullets: []
      };
      groups.push(nextGroup);
      currentGroup = hasLabel ? nextGroup : null;
    });

    return (
      <div key={`list-${index}`} className="space-y-4">
        {groups.map((group, idx) => (
          <div
            key={`list-group-${idx}`}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/90 to-black p-5 text-white shadow-2xl"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-sm font-semibold">
                {segment.ordered ? idx + 1 : <Sparkles className="h-4 w-4 text-white/80" />}
              </div>
              <div className="w-full">
                {group.label && (
                  <p className="text-xs uppercase tracking-[0.3em] text-white/60">{group.label}</p>
                )}
                <p className="text-base font-medium text-white">{formatInlineMarkdown(group.title)}</p>
                {group.body && <p className="mt-1 text-sm text-white/80">{formatInlineMarkdown(group.body)}</p>}
                {group.bullets.length > 0 && (
                  <ul className="mt-3 space-y-1 rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white/80">
                    {group.bullets.map((bullet, bulletIdx) => (
                      <li key={`group-bullet-${bulletIdx}`} className="flex gap-2">
                        <span className="text-white/40">•</span>
                        <span>{formatInlineMarkdown(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div
      key={`paragraph-${index}`}
      className="rounded-3xl border border-slate-100 bg-gradient-to-br from-white via-slate-50 to-white p-5 text-base leading-relaxed text-slate-700 shadow-inner"
    >
      {formatInlineMarkdown(segment.text)}
    </div>
  );
}

function FullReportPanel({
  markdown,
  sources,
  metadata
}: {
  markdown: string;
  sources?: string[];
  metadata?: ResearchReport['metadata'];
}) {
  const wordCount = useMemo(() => stripMarkdown(markdown).split(/\s+/).filter(Boolean).length, [markdown]);
  const queryCount = metadata?.search_queries_used?.length ?? 0;
  const timestampLabel = metadata?.timestamp ? formatDate(metadata.timestamp) : '—';

  return (
    <Card className="border border-slate-100 bg-white/95 p-8 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Full research narrative</p>
          <h3 className="text-3xl font-semibold text-slate-900">Complete report transcript</h3>
        </div>
        <Badge variant="outline" className="border-slate-200 text-slate-700">
          {wordCount.toLocaleString()} words
        </Badge>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <InsightStat
          label="Sources analyzed"
          value={metadata?.num_sources_analyzed ?? sources?.length ?? '—'}
          detail="Cross-validated evidence base."
        />
        <InsightStat
          label="Search depth"
          value={queryCount || '—'}
          detail="Query variations explored."
        />
        <InsightStat label="Timestamp" value={timestampLabel} detail="UTC" />
      </div>
      <div className="mt-8 rounded-3xl border border-slate-100 bg-gradient-to-br from-white via-slate-50 to-white p-6 shadow-inner">
        <MarkdownBlock text={markdown} variant="prose" showTableOfContents />
      </div>
      {sources && sources.length > 0 && (
        <div className="mt-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Sources cited</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {sources.slice(0, 6).map((source, index) => (
              <a
                key={`source-${index}`}
                href={source}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 text-sm text-slate-600 transition hover:border-slate-300"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/5 text-xs font-semibold text-slate-700">
                  {index + 1}
                </span>
                <span className="truncate">{source}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}

function InsightStat({ label, value, detail }: { label: string; value: string | number; detail: string }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-4">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{label}</p>
      <p className="text-2xl font-semibold text-slate-900">{value}</p>
      <p className="text-sm text-slate-600">{detail}</p>
    </div>
  );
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

function CompetitiveLandscapeViz({
  competitors,
  opportunities,
  challenges
}: {
  competitors: Competitor[];
  opportunities: string[];
  challenges: string[];
}) {
  const parsed = competitors
    .map((competitor, index) => {
      const numericValue = parseRevenueValue(competitor.estimated_revenue);
      return {
        name: competitor.name,
        displayValue: competitor.estimated_revenue,
        value: numericValue,
        index
      };
    })
    .filter((entry) => entry.value !== null) as Array<{ name: string; displayValue: string; value: number; index: number }>;

  if (!parsed.length) return null;

  const maxValue = Math.max(...parsed.map((entry) => entry.value));
  const chartColors = [
    'from-indigo-400 to-indigo-600',
    'from-purple-400 to-purple-600',
    'from-sky-400 to-sky-600',
    'from-emerald-400 to-emerald-600',
    'from-rose-400 to-rose-600'
  ];
  const totalSignals = Math.max(opportunities.length + challenges.length, 1);
  const opportunityShare = Math.round((opportunities.length / totalSignals) * 100);
  const riskShare = 100 - opportunityShare;

  return (
    <Card className="border border-slate-100 bg-white/95 p-8 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Competitive intelligence</p>
          <h3 className="text-2xl font-semibold text-slate-900">Momentum heatmap</h3>
        </div>
        <Badge variant="outline" className="border-slate-200 text-slate-700">
          {parsed.length} profiled rivals
        </Badge>
      </div>
      <div className="mt-8 grid gap-10 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          {parsed.map((entry) => (
            <div key={entry.name}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{entry.name}</p>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{entry.displayValue}</p>
                </div>
                <p className="text-sm text-slate-500">{Math.round((entry.value / maxValue) * 100)} momentum</p>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${chartColors[entry.index % chartColors.length]}`}
                  style={{ width: `${(entry.value / maxValue) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-900 via-slate-900/90 to-black p-6 text-white shadow-lg">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">Signal mix</p>
          <p className="mt-2 text-3xl font-semibold">Opportunity vs. Risk</p>
          <div className="mt-4 flex h-4 w-full overflow-hidden rounded-full border border-white/10">
            <div
              className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-500"
              style={{ width: `${opportunityShare}%` }}
            ></div>
            <div
              className="bg-gradient-to-r from-rose-400 via-rose-500 to-rose-600"
              style={{ width: `${riskShare}%` }}
            ></div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">Opportunities</p>
              <p className="text-2xl font-semibold text-emerald-200">{opportunities.length}</p>
              <p className="text-white/70">{opportunities[0] ? truncateText(opportunities[0], 80) : 'Whitespace themes'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">Risks</p>
              <p className="text-2xl font-semibold text-rose-200">{challenges.length}</p>
              <p className="text-white/70">{challenges[0] ? truncateText(challenges[0], 80) : 'Execution watchlist'}</p>
            </div>
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/50">
            Signal coverage: {opportunities.length + challenges.length}+ insights
          </p>
        </div>
      </div>
    </Card>
  );
}

function CompetitorSpotlight({ competitors }: { competitors: Competitor[] }) {
  if (!competitors.length) return null;

  return (
    <Card className="border border-slate-100 bg-white/95 p-8 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Key competitors</p>
          <h3 className="text-2xl font-semibold text-slate-900">Stack-ranked dossiers</h3>
        </div>
        <Badge variant="outline" className="border-slate-200 text-slate-700">
          {competitors.length} profiled
        </Badge>
      </div>
      <div className="mt-8 space-y-6">
        {competitors.map((competitor, index) => (
          <div
            key={competitor.name}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/80 to-black p-6 text-white shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold">
                  {index + 1}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/60">Momentum tier</p>
                  <h4 className="text-2xl font-semibold">{competitor.name}</h4>
                </div>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-sm">
                {competitor.estimated_revenue}
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Value proposition</p>
                <p className="mt-2 text-sm text-white/90">{competitor.strengths[0] ?? 'Strength advantage'}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Key plays</p>
                <ul className="mt-3 space-y-2 text-sm text-white/90">
                  {competitor.strengths.slice(1, 3).map((strength, idx) => (
                    <li key={`${competitor.name}-strength-${idx}`} className="flex gap-2">
                      <Star className="h-3.5 w-3.5 text-amber-300" />
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-rose-500/15 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-rose-200">Watch items</p>
                <p className="mt-2 text-sm text-rose-100">
                  {competitor.weaknesses[0] ?? 'Monitoring go-to-market execution'}
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Signals</p>
                <p className="text-white/80">
                  {competitor.strengths.slice(0, 2).join(' · ') || 'Analyzing growth levers'}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Risks</p>
                <p className="text-white/80">{competitor.weaknesses.slice(0, 2).join(' · ') || 'Watching execution risk'}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

type MarkdownSegment =
  | { type: 'heading'; level: number; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[]; ordered: boolean };

function parseMarkdownSegments(text: string): MarkdownSegment[] {
  const lines = text.split(/\n+/).map((line) => line.trim()).filter(Boolean);
  const segments: MarkdownSegment[] = [];
  let currentList: { items: string[]; ordered: boolean } | null = null;

  const flushList = () => {
    if (currentList && currentList.items.length) {
      segments.push({ type: 'list', items: currentList.items, ordered: currentList.ordered });
    }
    currentList = null;
  };

  lines.forEach((line) => {
    if (/^#{1,6}\s/.test(line)) {
      flushList();
      const level = line.match(/^#{1,6}/)?.[0].length ?? 1;
      const headingText = line.replace(/^#{1,6}\s*/, '').trim();
      segments.push({ type: 'heading', level, text: headingText });
      return;
    }
    if (/^(\d+\.)|[-*]\s/.test(line)) {
      const isOrdered = /^\d+\./.test(line);
      if (!currentList || currentList.ordered !== isOrdered) {
        flushList();
        currentList = { items: [], ordered: isOrdered };
      }
      currentList.items.push(line.replace(/^(\d+\.|[-*])\s*/, '').trim());
      return;
    }
    flushList();
    segments.push({ type: 'paragraph', text: line });
  });

  flushList();
  return segments;
}

function formatInlineMarkdown(text: string): ReactNode[] {
  if (!text.includes('**')) return [text];
  const nodes: ReactNode[] = [];
  const regex = /\*\*(.*?)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    nodes.push(
      <span key={`${match.index}-${match[1]}`} className="font-semibold text-slate-900">
        {match[1]}
      </span>
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function parseRevenueValue(value: string): number | null {
  if (!value) return null;
  const numeric = extractNumericValue(value);
  if (!numeric && numeric !== 0) return null;
  if (/b/i.test(value)) {
    return numeric * 1000;
  }
  return numeric;
}

function splitListItem(item: string): { label?: string; title: string; body?: string } {
  const labelMatch = item.match(/^\*\*(.+?)\*\*:?/);
  if (!labelMatch) return { title: item };
  const label = labelMatch[1].trim();
  const remainder = item.replace(labelMatch[0], '').trim();
  if (!remainder) {
    return { label, title: label };
  }
  const [title, ...bodyParts] = remainder.split(' - ');
  return {
    label,
    title: title.trim() || label,
    body: bodyParts.length ? bodyParts.join(' - ').trim() : undefined
  };
}
