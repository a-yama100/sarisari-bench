"use client";

import { CashChart, RevenueChart, StockoutsChart } from './RunCharts';
import type { Lang } from '@/lib/i18n';

interface DailyMetric {
  id: string;
  day: number;
  cash: number;
  revenue: number;
  profit: number;
  inventory_value: number;
  stockouts: number;
}

interface RunChartsWrapperProps {
  metrics: DailyMetric[];
  lang?: Lang;
}

export function RunChartsWrapper({ metrics, lang = 'en' }: RunChartsWrapperProps) {
  return (
    <div className="space-y-6 mb-8">
      <CashChart metrics={metrics} lang={lang} />
      <RevenueChart metrics={metrics} lang={lang} />
      <StockoutsChart metrics={metrics} lang={lang} />
    </div>
  );
}