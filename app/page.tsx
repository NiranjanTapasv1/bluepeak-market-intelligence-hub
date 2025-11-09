'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import {
  Search,
  Sparkles,
  TrendingUp,
  Target,
  Zap,
  ArrowRight,
  Clock,
  BarChart3,
  Layers,
  ShieldCheck,
  Activity,
  Globe
} from 'lucide-react';
import { createResearchJob } from '@/lib/api';

const EXAMPLE_QUERIES = [
  'Should we target the healthcare technology vertical?',
  'Fintech market analysis for small businesses',
  'AI-powered SaaS tools competitive landscape',
  'E-commerce platform opportunities in Southeast Asia',
  'Sustainable fashion market trends'
];

const NAV_LINKS = [
  { label: 'Platform', target: 'platform' },
  { label: 'Signals', target: 'signals' },
  { label: 'Workflow', target: 'workflow' },
  { label: 'Stories', target: 'lab' },
  { label: 'Pricing', target: 'cta' }
];

const FEATURE_HIGHLIGHTS = [
  {
    title: 'Market Pulse',
    description: 'Live market size, TAM, and CAGR broken down by every meaningful micromarket.',
    Icon: TrendingUp,
    accent: 'from-sky-500/40 to-indigo-500/10',
    border: 'border-sky-400/40'
  },
  {
    title: 'Competitor Lens',
    description: 'Stack-ranked differentiators, pricing ladders, and momentum signals in one view.',
    Icon: Target,
    accent: 'from-purple-500/40 to-fuchsia-500/10',
    border: 'border-purple-400/40'
  },
  {
    title: 'Strategic Plays',
    description: 'AI-authored recommendations with quantified upside and risk confidence.',
    Icon: Zap,
    accent: 'from-pink-500/40 to-orange-500/10',
    border: 'border-pink-400/40'
  }
];

const TIMELINE_STEPS = [
  {
    title: 'Drop your brief',
    description: 'Describe the segment, geography, or hypothesis you need validated.',
    Icon: Search,
    duration: '10s'
  },
  {
    title: 'AI scouting',
    description: 'We sweep analyst notes, earnings calls, private datasets, and live web.',
    Icon: Activity,
    duration: '20s'
  },
  {
    title: 'Insight assembly',
    description: 'Signals are clustered, weighted, and narrated like your favorite analyst.',
    Icon: Layers,
    duration: '20s'
  },
  {
    title: 'Decision pack',
    description: 'Get charts, citations, and next-best-actions ready to ship to leadership.',
    Icon: BarChart3,
    duration: '10s'
  }
];

const SIGNAL_STREAM = [
  'SaaS security budgets in EMEA ↑ 12% QoQ',
  'Comms platform churn spikes in LATAM telecom',
  'FinOps tooling searches +340% week / week',
  'EV fleet infra grants opening in APAC metros',
  'Self-serve BI seats consolidating in Fortune 1k',
  'Cloud data mesh RFIs referencing GenAI copilots',
  'Healthcare revops hiring intent surges in EU',
  'Retail media platforms eye warehouse robotics'
];

const LAB_EXPERIMENTS = [
  {
    title: 'Demand Radar',
    tag: 'Signals',
    summary: '217 net-new buying groups surfaced from procurement chatter and hiring velocity.',
    metric: '+217',
    metricLabel: 'accounts in motion',
    delta: '+18% week over week',
    palette: 'from-emerald-400/30 via-emerald-500/10 to-transparent',
    sparkline: [48, 60, 55, 70, 64, 80, 72, 88],
    insights: [
      'RFP volume now references “tool consolidation” in 62% of mentions.',
      'Largest spikes in cybersecurity, GTM automation, and supply chain AI.'
    ]
  },
  {
    title: 'Competitor Heatmap',
    tag: 'Intel',
    summary: 'Tracked 143 product releases + pricing shifts across nine challenger vendors.',
    metric: '143',
    metricLabel: 'moves logged',
    delta: '4 categories on watchlist',
    palette: 'from-fuchsia-400/30 via-purple-500/10 to-transparent',
    sparkline: [30, 35, 42, 40, 55, 58, 65, 60],
    insights: [
      'Usage-based pricing rolling into enterprise tiers ahead of plan.',
      'Three vendors quietly testing AI copilots for analyst workflows.'
    ]
  },
  {
    title: 'Momentum Playbook',
    tag: 'Strategy',
    summary: 'Auto-generated board brief outlines next-best-actions with quantified upside.',
    metric: '3.4x',
    metricLabel: 'projected lift',
    delta: 'Confidence 94 / 100',
    palette: 'from-sky-400/30 via-blue-500/10 to-transparent',
    sparkline: [20, 25, 30, 45, 50, 60, 65, 78],
    insights: [
      'Primary risk is procurement freeze in two sub-verticals.',
      'Recommended pilots staggered across three launch windows.'
    ]
  }
];

const TRUST_POINTS = [
  'Analyst-grade reasoning with citations and confidence scoring',
  'Competitive benchmarks, pricing ladders, and SWOT rollups',
  'Board-ready storylines exported as slides, briefs, or docs'
];

const METRICS = [
  { value: '60s', label: 'Idea → intelligence', detail: 'Average research cycle' },
  { value: '120+', label: 'Live data sources', detail: 'Private, macro & dark web feeds' },
  { value: '95%', label: 'Confidence rating', detail: 'Median accuracy across briefs' }
];

export default function Home() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeSignal, setActiveSignal] = useState(0);
  const [labIndex, setLabIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const activeLab = LAB_EXPERIMENTS[labIndex];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const job = await createResearchJob(query);
      router.push(`/research/${job.id}`);
    } catch (error) {
      console.error('Failed to create research job:', error);
      alert('Failed to start research. Please try again.');
      setLoading(false);
    }
  };

  const handleExampleClick = (example: string) => {
    setQuery(example);
    inputRef.current?.focus();
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSignal((prev) => (prev + 1) % SIGNAL_STREAM.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const labTimer = setInterval(() => {
      setLabIndex((prev) => (prev + 1) % LAB_EXPERIMENTS.length);
    }, 6000);
    return () => clearInterval(labTimer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (typeof document === 'undefined') return;
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-fuchsia-500/30 blur-[120px]"></div>
        <div className="absolute -bottom-32 right-0 h-[32rem] w-[32rem] rounded-full bg-sky-500/30 blur-[160px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,_255,_255,_0.08),_transparent_60%)]"></div>
        <div className="absolute inset-x-0 top-32 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-40"></div>
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 px-6 py-6 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-lg shadow-purple-500/40">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">BluePeak</p>
                <p className="text-xl font-semibold">Intelligence Cloud</p>
              </div>
            </div>

            <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
              {NAV_LINKS.map(({ label, target }) => (
                <button
                  key={label}
                  type="button"
                  className="rounded-full px-2 py-1 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  onClick={() => scrollToSection(target)}
                >
                  {label}
                </button>
              ))}
            </nav>

            <Button
              variant="outline"
              onClick={() => router.push('/history')}
              className="border-white/30 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <Clock className="mr-2 h-4 w-4" />
              History
            </Button>
          </div>
        </header>

        <main className="flex-1">
          <section id="stories" className="px-6 pb-20 pt-16 md:pt-24">
            <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                  <Sparkles className="h-3.5 w-3.5 text-pink-300" />
                  AI Market Desk
                </div>
                <h1 className="mt-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                  Market intelligence that feels handcrafted, delivered in{' '}
                  <span className="bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    60 seconds.
                  </span>
                </h1>
                <p className="mt-6 text-lg text-white/70 md:text-xl">
                  BluePeak distills thousands of signals—earnings calls, analyst notes, product reviews,
                  macro datasets—into the exact narrative, charts, and recommendations your leadership needs.
                </p>
                <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/60">
                  <span className="relative flex h-2 w-2 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300"></span>
                  </span>
                  Currently scouting
                  <span key={activeSignal} className="rounded-full bg-white/10 px-2 py-1 text-[0.65rem] font-semibold text-white/80 transition-all">
                    {SIGNAL_STREAM[activeSignal]}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap gap-6">
                  {METRICS.map((metric) => (
                    <div key={metric.label}>
                      <p className="text-4xl font-black text-white">{metric.value}</p>
                      <p className="text-sm uppercase tracking-wide text-white/50">{metric.label}</p>
                      <p className="text-sm text-white/60">{metric.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 space-y-3 text-sm text-white/70">
                  {TRUST_POINTS.map((point) => (
                    <p key={point} className="flex items-start gap-2">
                      <ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-300" />
                      {point}
                    </p>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Button
                    className="h-14 rounded-full bg-white text-slate-900 hover:bg-white/80"
                    onClick={() => inputRef.current?.focus()}
                  >
                    Start a brief
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <button
                    type="button"
                    className="flex h-14 items-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white/80 transition hover:text-white"
                  onClick={() => scrollToSection('workflow')}
                  >
                    <Globe className="h-4 w-4 text-sky-300" />
                    Watch a sample run
                  </button>
                </div>
              </div>

              <Card className="relative overflow-hidden border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-2xl">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-purple-500/20 opacity-80"></div>
                <div className="relative space-y-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">Ask Anything</p>
                    <h2 className="text-3xl font-semibold">Spin up a research sprint</h2>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="relative">
                      <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
                      <Input
                        ref={inputRef}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="e.g. SaaS security spend outlook in EMEA enterprise"
                        className="h-16 rounded-2xl border-white/10 bg-slate-900/70 pl-14 pr-4 text-base text-white placeholder:text-white/50 focus-visible:ring-white/40"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="h-16 w-full rounded-2xl bg-gradient-to-r from-sky-400 via-purple-500 to-pink-500 text-lg font-semibold shadow-lg shadow-pink-500/30 hover:scale-[1.01]"
                    >
                      {loading ? (
                        <>
                          <Sparkles className="mr-3 h-5 w-5 animate-spin" />
                          Researching...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-3 h-5 w-5 animate-pulse" />
                          Generate briefing
                          <ArrowRight className="ml-3 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </form>

                  <div className="space-y-3 text-sm">
                    <p className="text-xs uppercase tracking-[0.4em] text-white/50">Try these</p>
                    <div className="flex flex-wrap gap-2">
                      {EXAMPLE_QUERIES.map((example) => (
                        <button
                          key={example}
                          type="button"
                          onClick={() => handleExampleClick(example)}
                          disabled={loading}
                          className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-left text-sm text-white/80 transition hover:border-white/30 hover:text-white disabled:opacity-60"
                        >
                          {example}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          <section id="signals" className="px-6 py-16">
            <div className="mx-auto max-w-6xl space-y-8">
              <div className="flex flex-col gap-4 text-center">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">Live Signal Feed</p>
                <h2 className="text-4xl font-semibold">See the intelligence engine stream in real time.</h2>
                <p className="text-lg text-white/70">
                  Ingests analyst notes, product reviews, macro data, dark web chatter, and internal telemetry—then normalizes every signal.
                </p>
              </div>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-0 shadow-2xl">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-slate-950 opacity-70"></div>
                <div className="flex gap-6 whitespace-nowrap py-8 pl-6 pr-6">
                  <div className="flex gap-6 animate-marquee">
                    {[...SIGNAL_STREAM, ...SIGNAL_STREAM].map((signal, index) => (
                      <div
                        key={`${signal}-${index}`}
                        className="min-w-[16rem] rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 px-6 py-4 text-left shadow-lg backdrop-blur"
                      >
                        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Signal</p>
                        <p className="mt-2 text-base font-semibold text-white">{signal}</p>
                        <div className="mt-4 flex items-center justify-between text-xs text-white/60">
                          <span>Confidence {(80 + (index % 20)).toFixed(0)}%</span>
                          <span>{index % 2 === 0 ? 'Real-time' : 'Daily sweep'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="lab" className="px-6 py-16">
            <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">Research Lab</p>
                <h2 className="mt-4 text-4xl font-semibold">Play with the experiments powering every board-ready brief.</h2>
                <p className="mt-4 text-lg text-white/70">
                  Hover to tap into orchestrated workflows—each combines proprietary data nodes, LLM reasoning, and analyst QA.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {LAB_EXPERIMENTS.map((experiment, index) => (
                    <button
                      key={experiment.title}
                      type="button"
                      onMouseEnter={() => setLabIndex(index)}
                      onFocus={() => setLabIndex(index)}
                      className={`rounded-2xl border ${
                        index === labIndex ? 'border-white/50 bg-white/15 text-white' : 'border-white/10 bg-white/5 text-white/70'
                      } p-5 text-left transition hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30`}
                    >
                      <p className="text-xs uppercase tracking-[0.3em]">{experiment.tag}</p>
                      <p className="mt-3 text-lg font-semibold">{experiment.title}</p>
                      <p className="mt-2 text-sm text-white/70">{experiment.summary}</p>
                    </button>
                  ))}
                </div>
              </div>
              <Card className="relative overflow-hidden border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeLab.palette}`}></div>
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between text-sm uppercase tracking-[0.4em] text-white/70">
                    <span>{activeLab.tag}</span>
                    <span>Auto-updated</span>
                  </div>
                  <div className="flex items-end gap-4">
                    <div>
                      <p className="text-sm text-white/60">{activeLab.metricLabel}</p>
                      <p className="text-5xl font-black text-white">{activeLab.metric}</p>
                    </div>
                    <p className="text-emerald-300 text-sm">{activeLab.delta}</p>
                  </div>
                  <p className="text-white/80">{activeLab.summary}</p>
                  <div className="grid grid-cols-8 gap-2">
                    {activeLab.sparkline.map((value, idx) => (
                      <div key={`${activeLab.title}-spark-${idx}`} className="relative h-24 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                        <div
                          className="absolute bottom-0 w-full rounded-t-xl bg-gradient-to-t from-white/60 via-white/40 to-transparent"
                          style={{ height: `${value}%` }}
                        ></div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3 text-sm text-white/80">
                    {activeLab.insights.map((insight) => (
                      <p key={insight} className="flex gap-2">
                        <span className="text-white/40">•</span>
                        {insight}
                      </p>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </section>

          <section id="platform" className="px-6 py-16">
            <div className="mx-auto max-w-6xl">
              <div className="flex flex-col gap-4 text-center">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">What you unlock</p>
                <h2 className="text-4xl font-semibold">Everything an analyst desk would build, with superpowers.</h2>
                <p className="text-lg text-white/70">
                  Blend qualitative research, quantitative modeling, and narrative storytelling in one pass.
                </p>
              </div>
              <div className="mt-12 grid gap-6 md:grid-cols-3">
                {FEATURE_HIGHLIGHTS.map(({ title, description, Icon, accent, border }) => (
                  <Card
                    key={title}
                    className={`group relative overflow-hidden border ${border} bg-gradient-to-br ${accent} p-8 text-left shadow-xl backdrop-blur`}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/20 text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold">{title}</h3>
                    <p className="mt-3 text-sm text-white/80">{description}</p>
                    <div className="mt-6 flex items-center text-sm font-semibold text-white/70">
                      Explore signals
                      <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section id="workflow" className="px-6 py-20">
            <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-slate-900/30 to-black/30 p-10 shadow-2xl backdrop-blur-2xl">
              <div className="flex flex-col gap-4 text-center">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">Workflow</p>
                <h2 className="text-4xl font-semibold">Your research sprint, visualized.</h2>
                <p className="text-base text-white/70">
                  Every request travels through an orchestration layer that pairs LLM reasoning with vetted data nodes.
                </p>
              </div>
              <div className="mt-12 grid gap-6 md:grid-cols-4">
                {TIMELINE_STEPS.map(({ title, description, Icon, duration }) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-white/5 bg-white/5 p-5 text-left shadow-lg shadow-black/20 backdrop-blur"
                  >
                    <div className="flex items-center justify-between text-xs uppercase text-white/60">
                      <span>{duration}</span>
                      <Icon className="h-4 w-4 text-white/70" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                    <p className="mt-2 text-sm text-white/70">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="cta" className="px-6 pb-24">
            <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-sky-500/20 via-purple-500/20 to-pink-500/20 p-10 text-center shadow-2xl backdrop-blur-2xl">
              <ShieldCheck className="h-10 w-10 text-emerald-300" />
              <h2 className="text-4xl font-semibold">Confident decisions need confident intelligence.</h2>
              <p className="text-lg text-white/80">
                Pair AI velocity with analyst rigor. Spin up unlimited briefs, export to slides, and keep your leadership
                in the loop—without waiting weeks.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button className="h-14 rounded-full bg-white text-slate-900 hover:bg-white/80" onClick={() => inputRef.current?.focus()}>
                  Launch a research job
                </Button>
                <Button
                  variant="ghost"
                  className="h-14 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
                  onClick={() => router.push('/history')}
                >
                  View my past runs
                </Button>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 bg-slate-950/80 px-6 py-10 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 text-center text-sm text-white/60 md:flex-row md:items-center md:justify-between md:text-left">
            <p>© {new Date().getFullYear()} BluePeak Intelligence · Built with AI copilots</p>
            <div className="flex items-center justify-center gap-4">
              <button type="button" className="transition hover:text-white">
                Security
              </button>
              <button type="button" className="transition hover:text-white">
                Status
              </button>
              <button type="button" className="transition hover:text-white">
                Contact
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
