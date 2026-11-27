import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { RunChartsWrapper } from '@/components/RunChartsWrapper';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { localePath, type Lang } from '@/lib/i18n';
import { dateLocale, getContent, statusLabel } from '@/lib/content';

interface RunDetail {
  id: string;
  model_id: string;
  seed: number;
  horizon_days: number;
  status: string;
  final_score: number | null;
  started_at: string;
  finished_at: string | null;
  shared_models?: {
    display_name: string;
    provider: string;
  };
}

interface DailyMetric {
  id: string;
  day: number;
  cash: number;
  revenue: number;
  profit: number;
  inventory_value: number;
  stockouts: number;
}

export async function RunDetailPage({ lang, id }: { lang: Lang; id: string }) {
  const content = getContent(lang);
  const t = content.runDetail;

  const { data: run, error: runError } = await supabase
    .from('sb_runs')
    .select('*, shared_models(display_name, provider)')
    .eq('id', id)
    .single();

  const { data: metrics } = await supabase
    .from('sb_daily_metrics')
    .select('*')
    .eq('run_id', id)
    .order('day', { ascending: true });

  if (runError || !run) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 flex flex-col">
        <Navbar lang={lang} />
        <div className="flex-1 max-w-4xl mx-auto p-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <p className="text-red-600 text-lg">{t.notFound}</p>
            <Link href={localePath(lang, '/runs')} className="text-orange-600 hover:underline mt-4 inline-block">
              {t.back}
            </Link>
          </div>
        </div>
        <Footer lang={lang} />
      </main>
    );
  }

  const typedRun = run as RunDetail;
  const typedMetrics = (metrics || []) as DailyMetric[];

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    running: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    failed: 'bg-red-100 text-red-800',
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString(dateLocale(lang));
  };

  const formatPeso = (value: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const totalRevenue = typedMetrics.reduce((sum, m) => sum + (m.revenue || 0), 0);
  const totalProfit = typedMetrics.reduce((sum, m) => sum + (m.profit || 0), 0);
  const totalStockouts = typedMetrics.reduce((sum, m) => sum + (m.stockouts || 0), 0);
  const statusClass = statusColors[typedRun.status] || 'bg-gray-100';
  const statusText = statusLabel(lang, typedRun.status);

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 flex flex-col">
      <Navbar lang={lang} />
      <div className="flex-1 max-w-4xl mx-auto p-4 md:p-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{content.h1.runDetail}</h1>
            <span className={statusClass + " px-3 py-1 rounded-full text-sm font-medium"}>
              {statusText}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
            <div>
              <p className="text-sm text-gray-500">{t.model}</p>
              <Link href={localePath(lang, "/models/" + typedRun.model_id)} className="text-base md:text-lg font-semibold text-blue-600 hover:underline">
                {typedRun.shared_models?.display_name || typedRun.model_id}
              </Link>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t.seed}</p>
              <p className="text-base md:text-lg font-semibold text-gray-800">{typedRun.seed}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t.days}</p>
              <p className="text-base md:text-lg font-semibold text-gray-800">{typedRun.horizon_days}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t.finalScore}</p>
              <p className="text-base md:text-lg font-semibold text-orange-600">
                {typedRun.final_score !== null ? formatPeso(typedRun.final_score) : '-'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-6 text-sm text-gray-600">
            <div>
              <p className="text-gray-500">{t.started}</p>
              <p>{formatDate(typedRun.started_at)}</p>
            </div>
            <div>
              <p className="text-gray-500">{t.finished}</p>
              <p>{typedRun.finished_at ? formatDate(typedRun.finished_at) : '-'}</p>
            </div>
          </div>
        </div>

        {typedMetrics.length > 0 ? (
          <>
            <RunChartsWrapper metrics={typedMetrics} lang={lang} />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 md:gap-4 mb-8">
              <div className="bg-white rounded-xl shadow p-4 md:p-6 text-center">
                <p className="text-xs md:text-sm text-gray-500">{t.totalRevenue}</p>
                <p className="text-lg md:text-2xl font-bold text-green-600">{formatPeso(totalRevenue)}</p>
              </div>
              <div className="bg-white rounded-xl shadow p-4 md:p-6 text-center">
                <p className="text-xs md:text-sm text-gray-500">{t.totalProfit}</p>
                <p className="text-lg md:text-2xl font-bold text-blue-600">{formatPeso(totalProfit)}</p>
              </div>
              <div className="bg-white rounded-xl shadow p-4 md:p-6 text-center">
                <p className="text-xs md:text-sm text-gray-500">{t.totalStockouts}</p>
                <p className="text-lg md:text-2xl font-bold text-red-600">{totalStockouts}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-4 md:p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6">{t.dailyMetrics}</h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">{t.day}</th>
                      <th className="py-3 px-4 text-center text-sm font-semibold text-gray-600">{t.cash}</th>
                      <th className="py-3 px-4 text-center text-sm font-semibold text-gray-600">{t.revenue}</th>
                      <th className="py-3 px-4 text-center text-sm font-semibold text-gray-600">{t.profit}</th>
                      <th className="py-3 px-4 text-center text-sm font-semibold text-gray-600">{t.inventory}</th>
                      <th className="py-3 px-4 text-center text-sm font-semibold text-gray-600">{t.stockouts}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {typedMetrics.map((metric) => (
                      <tr key={metric.id} className="border-b border-gray-100 hover:bg-orange-50">
                        <td className="py-3 px-4 font-medium text-gray-800">{t.dayN(metric.day)}</td>
                        <td className="py-3 px-4 text-right font-mono text-gray-600">{formatPeso(metric.cash)}</td>
                        <td className="py-3 px-4 text-right font-mono text-green-600">{formatPeso(metric.revenue)}</td>
                        <td className="py-3 px-4 text-right font-mono text-blue-600">{formatPeso(metric.profit)}</td>
                        <td className="py-3 px-4 text-right font-mono text-gray-600">{formatPeso(metric.inventory_value)}</td>
                        <td className="py-3 px-4 text-right font-mono text-red-600">{metric.stockouts}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <p className="text-gray-500">{t.noMetrics(lang === 'ja' ? statusText : typedRun.status)}</p>
          </div>
        )}
      </div>
      <Footer lang={lang} />
    </main>
  );
}
