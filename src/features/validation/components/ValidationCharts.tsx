import type { ReactNode } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Clock3 } from 'lucide-react'
import type { IdentifierResult } from '../../../types/validation'

interface ValidationChartsProps {
  results: IdentifierResult[]
}

const STATUS_COLORS = ['#15803D', '#DC2626', '#D97706']

function ChartTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name?: string; value?: string | number; color?: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3 shadow-xl shadow-slate-900/10">
      {label && <p className="mb-1.5 text-[11px] font-semibold text-slate-500">{label}</p>}
      {payload.map((entry, index) => (
        <p key={entry.name ?? index} className="flex items-center gap-2 text-xs font-semibold text-slate-800">
          <span className="size-2 rounded-full" style={{ backgroundColor: entry.color ?? '#3B82F6' }} />
          {entry.name}: {Number(entry.value ?? 0).toLocaleString()}
        </p>
      ))}
    </div>
  )
}

function ChartCard({ title, description, children }: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <article className="rounded-2xl border border-white/80 bg-white/90 p-5 shadow-[0_16px_50px_-36px_rgba(17,24,39,0.28)] backdrop-blur sm:p-6">
      <div>
        <h3 className="text-sm font-bold tracking-tight text-slate-900">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
      {children}
    </article>
  )
}

export function ValidationCharts({ results }: ValidationChartsProps) {
  const distribution = [
    { name: 'Valid', value: results.filter((result) => result.status === 'valid').length },
    { name: 'Invalid', value: results.filter((result) => result.status === 'invalid').length },
    { name: 'Warnings', value: results.filter((result) => result.status === 'warning').length },
  ]
  const entityBreakdown = [
    { name: 'CIN', count: results.filter((result) => result.entityType === 'CIN').length },
    { name: 'LLPIN', count: results.filter((result) => result.entityType === 'LLPIN').length },
    { name: 'Unknown', count: results.filter((result) => result.entityType === 'UNKNOWN').length },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <ChartCard
        title="Validation distribution"
        description="Final status for identifiers in this validation run."
      >
        <div className="mt-3 grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_150px]">
          <div className="relative h-[220px] min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={66}
                  outerRadius={88}
                  paddingAngle={3}
                  stroke="none"
                  animationDuration={550}
                >
                  {distribution.map((entry, index) => (
                    <Cell key={entry.name} fill={STATUS_COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold tabular-nums tracking-tight text-slate-900">
                {results.length.toLocaleString()}
              </span>
              <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                identifiers
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-1">
            {distribution.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2 rounded-xl bg-slate-50 px-2.5 py-2 sm:px-3">
                <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: STATUS_COLORS[index] }} />
                <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-slate-600">{entry.name}</span>
                <span className="text-xs font-bold tabular-nums text-slate-900">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </ChartCard>

      <ChartCard
        title="Entity breakdown"
        description="CIN, LLPIN, and unclassified entries in this run."
      >
        <div className="mt-4 h-[220px] min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={entityBreakdown} margin={{ top: 8, right: 12, bottom: 4, left: -18 }}>
              <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeDasharray="4 4" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--chart-tick)', fontSize: 11 }} />
              <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: 'var(--chart-tick)', fontSize: 10 }} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'var(--chart-cursor)' }} />
              <Bar dataKey="count" name="Identifiers" radius={[7, 7, 0, 0]} maxBarSize={54} animationDuration={550}>
                {entityBreakdown.map((entry, index) => (
                  <Cell key={entry.name} fill={['#3B82F6', '#14B8A6', '#8B5CF6'][index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <ChartCard
        title="Validation activity"
        description="Timestamped history is intentionally not retained in this browser-only app."
      >
        <div className="mt-4 flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-gradient-to-br from-slate-50 to-white px-5 text-center">
          <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-blue-100 to-violet-100 text-blue-700">
            <Clock3 size={20} aria-hidden="true" />
          </span>
          <p className="mt-3 text-sm font-semibold text-slate-800">No activity timeline yet</p>
          <p className="mt-1 max-w-[330px] text-xs leading-5 text-slate-500">
            CINwise processes each batch locally and doesn’t store timestamped history. This panel will show a trend only when real history is available.
          </p>
        </div>
      </ChartCard>
    </div>
  )
}
