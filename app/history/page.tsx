'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sparkles,
  ArrowLeft,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  BarChart3,
  TrendingUp,
  TimerReset,
  Activity
} from 'lucide-react';
import { getResearchHistory } from '@/lib/api';
import { ResearchJob } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export default function HistoryPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<ResearchJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const history = await getResearchHistory();
        setJobs(history);
      } catch (error) {
        console.error('Failed to fetch history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const aggregateStats = useMemo(() => {
    if (!jobs.length) {
      return { total: 0, avgTime: 0, completionRate: 0 };
    }
    const completedJobs = jobs.filter((job) => job.status === 'completed');
    const durations = completedJobs.map((job) => {
      if (!job.completed_at) return 0;
      return Math.max(
        0,
        (new Date(job.completed_at).getTime() - new Date(job.created_at).getTime()) / 1000
      );
    });
    const avgTime = durations.length ? durations.reduce((sum, val) => sum + val, 0) / durations.length : 0;
    return {
      total: jobs.length,
      avgTime: Math.round(avgTime),
      completionRate: Math.round((completedJobs.length / jobs.length) * 100)
    };
  }, [jobs]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-purple-500/30 blur-[120px]"></div>
        <div className="absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-sky-500/30 blur-[160px]"></div>
        <div className="absolute inset-x-0 top-32 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 px-6 py-6 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">BluePeak</p>
              <p className="text-lg font-semibold text-white">Intelligence Cloud</p>
            </div>
          </div>
          <Button variant="ghost" onClick={() => router.push('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to home
          </Button>
        </div>
      </header>

      <main className="relative z-10 px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-white shadow-2xl backdrop-blur">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">Command log</p>
                <h1 className="mt-3 text-4xl font-semibold">Research History</h1>
                <p className="text-white/70">
                  Every brief you’ve sent to BluePeak—timestamps, durations, and outcomes, all in one control room.
                </p>
              </div>
              {!!jobs.length && (
                <div className="grid gap-4 md:grid-cols-3">
                  <StatCard icon={BarChart3} label="Briefs completed" value={aggregateStats.total.toString()} />
                  <StatCard icon={TimerReset} label="Avg. turnaround" value={`${aggregateStats.avgTime || 0}s`} />
                  <StatCard icon={TrendingUp} label="Completion rate" value={`${aggregateStats.completionRate || 0}%`} />
                </div>
              )}
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-10 w-10 animate-spin text-white" />
            </div>
          ) : jobs.length === 0 ? (
            <Card className="border border-white/10 bg-white/5 p-12 text-center text-white shadow-xl backdrop-blur">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20">
                <Clock className="h-8 w-8 text-white/50" />
              </div>
              <h2 className="mt-6 text-2xl font-semibold">No research runs yet</h2>
              <p className="mt-2 text-white/70">Launch your first market brief and it will appear here within seconds.</p>
              <Button className="mt-6 rounded-full bg-white text-slate-900 hover:bg-white/90" onClick={() => router.push('/')}>
                <Sparkles className="mr-2 h-4 w-4 text-pink-400" />
                Start new research
              </Button>
            </Card>
          ) : (
            <div className="space-y-4">
              {jobs.map((job) => (
                <button
                  type="button"
                  key={job.id}
                  onClick={() => router.push(`/research/${job.id}`)}
                  className="relative w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-white/5 to-white/[0.02] p-6 text-left text-white shadow-lg transition hover:-translate-y-1 hover:border-white/30"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.4em] text-white/60">Brief</p>
                      <h3 className="mt-2 text-xl font-semibold">{job.query}</h3>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-white/60">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-white/40" />
                          {formatDate(job.created_at)}
                        </span>
                        {job.completed_at && (
                          <span className="flex items-center gap-1">
                            <Activity className="h-4 w-4 text-white/40" />
                            {Math.round(
                              (new Date(job.completed_at).getTime() - new Date(job.created_at).getTime()) / 1000
                            )}
                            s turnaround
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {job.status === 'completed' && (
                        <Badge variant="outline" className="border-emerald-300/40 text-emerald-200">
                          <CheckCircle2 className="mr-1 h-4 w-4" />
                          Completed
                        </Badge>
                      )}
                      {job.status === 'failed' && (
                        <Badge variant="outline" className="border-rose-300/40 text-rose-200">
                          <XCircle className="mr-1 h-4 w-4" />
                          Failed
                        </Badge>
                      )}
                      {job.status !== 'completed' && job.status !== 'failed' && (
                        <Badge variant="outline" className="border-sky-300/40 text-sky-200">
                          <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                          In flight
                        </Badge>
                      )}
                      <div className="rounded-full border border-white/30 px-4 py-2 text-sm text-white/80 transition hover:bg-white/10">
                        View report
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {jobs.length > 0 && (
            <div className="text-center">
              <Button className="rounded-full bg-white text-slate-900 hover:bg-white/90" size="lg" onClick={() => router.push('/')}>
                <Sparkles className="mr-2 h-4 w-4 text-pink-400" />
                Start another brief
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value
}: {
  icon: typeof Sparkles;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left">
      <Icon className="h-5 w-5 text-white/70" />
      <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/60">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}
