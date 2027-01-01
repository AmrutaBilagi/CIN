import { lazy, Suspense } from 'react'
import { motion } from 'motion/react'
import { Activity, ArrowUpRight, Sparkles } from 'lucide-react'
import type { IdentifierResult } from '../../../types/validation'
import { ResultsSummary } from './ResultsSummary'

const ValidationCharts = lazy(() =>
  import('./ValidationCharts').then((module) => ({ default: module.ValidationCharts })),
)

interface AnalyticsDashboardProps {
  results: IdentifierResult[]
  onLoadSample: () => void
}

function ChartSkeleton() {
  return (
    <div aria-label="Loading validation charts" className="grid gap-4 lg:grid-cols-2">
      {[0, 1, 2].map((item) => (
        <div key={item} className="min-h-[300px] animate-pulse rounded-2xl border border-white bg-white/90 p-6">
          <div className="h-4 w-36 rounded bg-slate-100" />
          <div className="mt-2 h-3 w-52 max-w-full rounded bg-slate-100" />
          <div className="mt-6 h-[220px] rounded-xl bg-slate-50" />
        </div>
      ))}
    </div>
  )
}

export function AnalyticsDashboard({ results, onLoadSample }: AnalyticsDashboardProps) {
  const hasResults = results.length > 0

  return (
    <section id="analytics" aria-labelledby="analytics-heading">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-700">
            <Activity size={13} aria-hidden="true" />
            Current session
          </span>
          <h2 id="analytics-heading" className="mt-1.5 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
            Validation analytics
          </h2>
        </div>
        {hasResults && (
          <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[11px] font-semibold text-blue-700">
            {results.length.toLocaleString()} {results.length === 1 ? 'record' : 'records'} in this run
          </span>
        )}
      </div>

      {hasResults ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <ResultsSummary results={results} />
          <div className="mt-4">
            <Suspense fallback={<ChartSkeleton />}>
              <ValidationCharts results={results} />
            </Suspense>
          </div>
        </motion.div>
      ) : (
        <div className="overflow-hidden rounded-[26px] border border-white bg-white shadow-[0_24px_70px_-45px_rgba(37,99,235,0.35)]">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative overflow-hidden px-6 py-8 sm:px-9 sm:py-10">
              <div aria-hidden="true" className="absolute -left-16 -top-20 size-48 rounded-full bg-blue-100/60 blur-3xl" />
              <div className="relative">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/20">
                  <Sparkles size={21} aria-hidden="true" />
                </span>
                <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.17em] text-blue-700">Your workspace is ready</p>
                <h3 className="mt-2 max-w-[440px] text-2xl font-bold leading-tight tracking-[-0.035em] text-slate-950 sm:text-[30px]">
                  Turn corporate identifiers into clear, actionable insight.
                </h3>
                <p className="mt-3 max-w-[470px] text-sm leading-6 text-slate-600">
                  Paste a CIN or LLPIN above to check its format, decode supported fields, and review results in one place. No sample numbers are shown as your data.
                </p>
                <button
                  type="button"
                  onClick={onLoadSample}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Explore with sample data <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="border-t border-slate-100 bg-gradient-to-br from-slate-50 to-blue-50/60 p-6 sm:p-8 lg:border-l lg:border-t-0">
              <p className="text-xs font-bold uppercase tracking-[0.13em] text-slate-500">A simple workflow</p>
              <div className="mt-5 space-y-4">
                {[
                  ['01', 'Paste or import', 'Add one identifier or a full list.'],
                  ['02', 'Validate and decode', 'Review format checks and supported CIN fields.'],
                  ['03', 'Explore your results', 'Filter, inspect details, and export a CSV.'],
                ].map(([step, title, description]) => (
                  <div key={step} className="flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-blue-100 bg-white text-[10px] font-bold text-blue-700 shadow-sm">
                      {step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{title}</p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-500">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-start gap-2 rounded-xl border border-white bg-white/80 px-3.5 py-3">
                <Activity size={15} className="mt-0.5 shrink-0 text-teal-600" aria-hidden="true" />
                <p className="text-[11px] leading-5 text-slate-500">
                  Analytics stay empty until you run a validation. No historical activity is invented or stored.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
