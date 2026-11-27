'use client'

import { useRouter } from 'next/navigation'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
  LabelList,
} from 'recharts'
import { localePath, type Lang } from '@/lib/i18n'
import { getContent } from '@/lib/content'

interface ProfitDataItem {
  modelId: string
  name: string
  avgScore: number
  profitPercent: number
}

interface ProfitPerformanceChartProps {
  data: ProfitDataItem[]
  initialCash: number
  lang?: Lang
}

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4', '#84cc16', '#14b8a6', '#f43f5e', '#6366f1', '#a855f7']

// Format number as PHP currency
const formatPeso = (value: number) => {
  return '₱' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

// Custom label renderer for inside the bar
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const renderInsideLabel = (props: any) => {
  const { x, y, width, height, value } = props
  if (width < 90) return null
  
  const labelX = x + 8
  const labelY = y + height / 2
  
  return (
    <g>
      <rect
        x={labelX}
        y={labelY - 9}
        width={74}
        height={18}
        fill="rgba(0,0,0,0.7)"
        rx={3}
      />
      <text
        x={labelX + 37}
        y={labelY + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="white"
        fontSize={11}
        fontWeight={500}
      >
        {formatPeso(Number(value))}
      </text>
    </g>
  )
}

export function ProfitPerformanceChart({ data, initialCash, lang = 'en' }: ProfitPerformanceChartProps) {
  const router = useRouter()
  const t = getContent(lang).charts
  const modelHref = (id: string) => localePath(lang, '/models/' + id)

  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center bg-gray-100 rounded text-gray-400">
        {t.noData}
      </div>
    )
  }

  // Calculate max value for domain
  const maxPercent = Math.max(...data.map(d => d.profitPercent))
  const domainMax = Math.ceil(maxPercent / 10) * 10 + 10

  const chartHeight = Math.max(300, data.length * 45)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const formatLabel = (value: any) => {
    const num = Number(value)
    return isNaN(num) ? '' : num.toFixed(1) + '%'
  }

  // Custom Y-axis tick for clickable labels
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomYAxisTick = (props: any) => {
    const { x, y, payload } = props
    const modelData = data.find(d => d.name === payload.value)
    const index = data.findIndex(d => d.name === payload.value)
    const color = COLORS[index % COLORS.length]
    
    return (
      <g 
        transform={"translate(" + x + "," + y + ")"}
        style={{ cursor: 'pointer' }}
        onClick={() => modelData && router.push(modelHref(modelData.modelId))}
      >
        <text
          x={-5}
          y={0}
          dy={4}
          textAnchor="end"
          fill={color}
          fontSize={12}
          fontWeight={500}
          style={{ cursor: 'pointer' }}
        >
          <tspan className="hover:underline">{payload.value}</tspan>
        </text>
      </g>
    )
  }

  return (
    <div className="[&_svg]:outline-none [&_*]:outline-none">
      <div className="overflow-x-auto">
        <div style={{ minWidth: '400px', height: chartHeight }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 20, right: 60, left: 10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                type="number" 
                domain={[0, domainMax]}
                tickFormatter={(value) => value + '%'}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={120}
                tick={<CustomYAxisTick />}
              />
              <Tooltip
                formatter={(value) => [Number(value).toFixed(1) + '%', t.returnLabel]}
                labelFormatter={(label) => t.modelPrefix + String(label)}
              />
              <ReferenceLine x={100} stroke="#9ca3af" strokeDasharray="3 3" />
              <Bar
                dataKey="profitPercent"
                name={t.roiName}
                style={{ cursor: 'pointer' }}
                radius={[0, 4, 4, 0]}
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={entry.modelId} 
                    fill={COLORS[index % COLORS.length]}
                    onClick={() => router.push(modelHref(entry.modelId))}
                  />
                ))}
                <LabelList 
                  dataKey="profitPercent" 
                  position="right" 
                  formatter={formatLabel}
                  style={{ fontSize: 11, fill: '#6b7280' }}
                />
                <LabelList 
                  dataKey="avgScore" 
                  content={renderInsideLabel}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-center py-2 px-3 font-semibold text-gray-700">{t.rank}</th>
              <th className="text-center py-2 px-3 font-semibold text-gray-700">{t.model}</th>
              <th className="text-center py-2 px-3 font-semibold text-gray-700">{t.finalCash}</th>
              <th className="text-center py-2 px-3 font-semibold text-gray-700">{t.returnLabel}</th>
              <th className="text-center py-2 px-3 font-semibold text-gray-700">{t.profit}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => {
              const profit = item.avgScore - initialCash
              const isProfit = profit >= 0
              return (
                <tr
                  key={item.modelId}
                  className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => router.push(modelHref(item.modelId))}
                >
                  <td className="py-2 px-3 text-center text-gray-500">{index + 1}</td>
                  <td className="py-2 px-3 text-left">
                    <span 
                      className="font-medium hover:underline"
                      style={{ color: COLORS[index % COLORS.length] }}
                    >
                      {item.name}
                    </span>
                  </td>
                  <td className="py-2 px-3 text-right font-mono">{formatPeso(item.avgScore)}</td>
                  <td className="py-2 px-3 text-right">
                    <span className={item.profitPercent >= 100 ? 'font-bold text-green-600' : 'text-red-600'}>
                      {item.profitPercent.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-2 px-3 text-right font-mono">
                    <span className={isProfit ? 'text-green-600' : 'text-red-600'}>
                      {isProfit ? '+' : ''}{formatPeso(profit)}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 text-xs text-gray-500 text-center">
        {t.initialCash(formatPeso(initialCash))}
      </div>
    </div>
  )
}
