import Link from 'next/link'
import { jsonLd as toJsonLd } from '@/lib/security/escapeHtml'
import Image from 'next/image'
import { supabaseAdmin } from '@/lib/supabase'
import { ModelComparisonChart } from '@/components/ModelComparisonChart'
import { ProfitPerformanceChart } from '@/components/ProfitPerformanceChart'
import { HomeNavbar } from '@/components/HomeNavbar'
import { Footer } from '@/components/Footer'
import { SITE_URL, localePath, type Lang } from '@/lib/i18n'
import { getContent } from '@/lib/content'

const INITIAL_CASH = 10000

function buildJsonLd(lang: Lang) {
  const c = getContent(lang).home
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Sarisari-Bench",
    "description": c.jsonLdDescription,
    "url": SITE_URL + (lang === 'en' ? '/en' : ''),
    "inLanguage": lang,
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "author": {
      "@type": "Organization",
      "name": "Sarisari-Bench Team"
    },
    "datePublished": "2025-01-01",
    "softwareVersion": "1.0"
  }
}

function buildFaqJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "inLanguage": lang,
    "mainEntity": getContent(lang).home.faq.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  }
}

async function getChartData() {

  const { data: runs } = await supabaseAdmin
    .from('sb_runs')
    .select('id, model_id, seed, final_score')
    .eq('status', 'completed')
    .order('model_id')

  if (!runs || runs.length === 0) {
    return []
  }

  const { data: models } = await supabaseAdmin
    .from('shared_models')
    .select('id, display_name')

  const modelMap = new Map(models?.map(m => [m.id, m.display_name]) || [])

  const modelScores: Record<string, { scores: number[], name: string }> = {}

  for (const run of runs) {
    if (!modelScores[run.model_id]) {
      modelScores[run.model_id] = {
        scores: [],
        name: modelMap.get(run.model_id) || run.model_id
      }
    }
    if (run.final_score !== null) {
      modelScores[run.model_id].scores.push(Number(run.final_score))
    }
  }

  const result = Object.entries(modelScores)
    .filter(([, data]) => data.scores.length > 0)
    .map(([modelId, data]) => ({
      modelId,
      name: data.name,
      avgScore: Math.round(data.scores.reduce((a, b) => a + b, 0) / data.scores.length),
      runs: data.scores.length
    }))
    .sort((a, b) => b.avgScore - a.avgScore)

  return result
}

function getProfitPerformanceData(chartData: { modelId: string; name: string; avgScore: number }[]) {
  if (chartData.length === 0) return []

  return chartData.map(item => ({
    modelId: item.modelId,
    name: item.name,
    avgScore: item.avgScore,
    profitPercent: (item.avgScore / INITIAL_CASH) * 100
  }))
}

async function getModelComparisonData() {
  const { data: runs } = await supabaseAdmin
    .from('sb_runs')
    .select('id, model_id')
    .eq('status', 'completed')

  if (!runs || runs.length === 0) return []

  const { data: models } = await supabaseAdmin
    .from('shared_models')
    .select('id, display_name')

  const modelMap = new Map(models?.map(m => [m.id, m.display_name]) || [])

  const runsByModel: Record<string, string[]> = {}
  for (const run of runs) {
    if (!runsByModel[run.model_id]) {
      runsByModel[run.model_id] = []
    }
    runsByModel[run.model_id].push(run.id)
  }

  const modelDataArray = []

  for (const [modelId, runIds] of Object.entries(runsByModel)) {
    const { data: metrics } = await supabaseAdmin
      .from('sb_daily_metrics')
      .select('run_id, day, cash')
      .in('run_id', runIds)
      .order('day')

    if (!metrics || metrics.length === 0) continue

    const dayTotals: Record<number, { sum: number, count: number }> = {}
    for (const metric of metrics) {
      const day = metric.day
      if (!dayTotals[day]) {
        dayTotals[day] = { sum: 0, count: 0 }
      }
      dayTotals[day].sum += Number(metric.cash)
      dayTotals[day].count += 1
    }

    const avgCash: number[] = []
    for (let day = 1; day <= 30; day++) {
      if (dayTotals[day]) {
        avgCash.push(Math.round(dayTotals[day].sum / dayTotals[day].count))
      }
    }

    if (avgCash.length > 0) {
      modelDataArray.push({
        modelId,
        modelName: modelMap.get(modelId) || modelId,
        dailyCash: avgCash
      })
    }
  }

  return modelDataArray
}

export async function HomePage({ lang }: { lang: Lang }) {
  const chartData = await getChartData()
  const comparisonData = await getModelComparisonData()
  const profitData = getProfitPerformanceData(chartData)
  const content = getContent(lang)
  const c = content.home

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(buildJsonLd(lang)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(buildFaqJsonLd(lang)) }}
      />
      <div className="flex-1">
        <div className="container mx-auto px-4 pt-4 max-w-4xl">
          <div className="rounded-2xl min-h-80 md:min-h-96 w-full p-6 md:px-16 md:py-12 text-white flex flex-col justify-between relative overflow-hidden">
            <Image
              src="/images/hero.jpg"
              alt={c.heroAlt}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/50 rounded-2xl"></div>
            <HomeNavbar lang={lang} />
            <div className="relative z-10">
              <p className="text-sm mb-2">{c.kicker}</p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{content.h1.home}</h1>
              <p className="text-base md:text-lg max-w-2xl leading-relaxed">
                {c.heroLead}
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 pt-6 pb-2 max-w-4xl">
          <div className="mb-4">
            <p className="text-gray-600 leading-relaxed">
              {c.intro}
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
            <h2 className="text-lg font-semibold mb-2">{c.roiTitle}</h2>
            <p className="text-sm text-gray-500 mb-4">{c.roiNote(INITIAL_CASH.toLocaleString())}</p>
            <ProfitPerformanceChart data={profitData} initialCash={INITIAL_CASH} lang={lang} />
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-12">
            <h2 className="text-lg font-semibold mb-2">{c.cashTitle}</h2>
            <p className="text-sm text-gray-500 mb-4">{c.cashNote}</p>
            <ModelComparisonChart data={comparisonData} lang={lang} />
          </div>

          <h2 className="text-2xl font-bold mb-6">{c.exploreTitle}</h2>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Link href={localePath(lang, '/leaderboard')} className="block p-6 bg-gray-50 border border-gray-200 rounded-lg hover:border-gray-400 transition">
              <h3 className="text-lg font-semibold mb-2">{c.cards.leaderboard.title}</h3>
              <p className="text-gray-600 text-sm">{c.cards.leaderboard.text}</p>
            </Link>
            <Link href={localePath(lang, '/models')} className="block p-6 bg-gray-50 border border-gray-200 rounded-lg hover:border-gray-400 transition">
              <h3 className="text-lg font-semibold mb-2">{c.cards.models.title}</h3>
              <p className="text-gray-600 text-sm">{c.cards.models.text}</p>
            </Link>
            <Link href={localePath(lang, '/runs')} className="block p-6 bg-gray-50 border border-gray-200 rounded-lg hover:border-gray-400 transition">
              <h3 className="text-lg font-semibold mb-2">{c.cards.runs.title}</h3>
              <p className="text-gray-600 text-sm">{c.cards.runs.text}</p>
            </Link>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">{c.faqTitle}</h2>
            <div className="space-y-4">
              {c.faq.map((item, index) => (
                <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                  <h3 className="font-semibold text-gray-900 mb-2">{item.question}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer lang={lang} />
    </main>
  )
}
