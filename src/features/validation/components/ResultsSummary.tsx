import { useEffect } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { AlertTriangle, CircleCheck, CircleX, ListChecks } from 'lucide-react'
import type { IdentifierResult } from '../../../types/validation'

interface ResultsSummaryProps {
  results: IdentifierResult[]
}

function AnimatedCount({ value }: { value: number }) {
  const count = useMotionValue(0)
  const displayValue = useTransform(count, (latest) => Math.round(latest).toLocaleString())
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const animation = animate(count, value, {
      duration: prefersReducedMotion ? 0 : 0.55,
      ease: 'easeOut',
    })
    return () => animation.stop()
  }, [count, prefersReducedMotion, value])

  return (
    <motion.span aria-hidden="true">{displayValue}</motion.span>
  )
}

export function ResultsSummary({ results }: ResultsSummaryProps) {
  const warningCount = results.filter((result) =>
    result.issues.some((issue) => issue.severity === 'warning'),
  ).length
  const metrics = [
    {
      label: 'Total processed',
      value: results.length,
      icon: ListChecks,
      tone: 'from-blue-500 to-cyan-500',
      surface: 'bg-blue-50 text-blue-700',
    },
    {
      label: 'Valid identifiers',
      value: results.filter((result) => result.status === 'valid').length,
      icon: CircleCheck,
      tone: 'from-teal-500 to-emerald-500',
      surface: 'bg-teal-50 text-teal-700',
    },
    {
      label: 'Invalid identifiers',
      value: results.filter((result) => result.status === 'invalid').length,
      icon: CircleX,
      tone: 'from-pink-500 to-rose-500',
      surface: 'bg-pink-50 text-pink-700',
    },
    {
      label: 'Warnings detected',
      value: warningCount,
      icon: AlertTriangle,
      tone: 'from-amber-500 to-orange-500',
      surface: 'bg-amber-50 text-amber-700',
    },
  ]

  return (
    <section aria-label="Validation summary" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {metrics.map(({ label, value, icon: Icon, tone, surface }, index) => (
        <motion.article
          key={label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.055 }}
          whileHover={{ y: -3 }}
          className="rounded-2xl border border-white bg-white p-4 shadow-[0_14px_42px_-34px_rgba(15,23,42,0.3)] sm:p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold text-slate-500">{label}</p>
              <p
                aria-label={`${label}: ${value.toLocaleString()}`}
                aria-live="polite"
                className="mt-2 text-[26px] font-bold tabular-nums tracking-tight text-slate-950 sm:text-3xl"
              >
                <AnimatedCount value={value} />
              </p>
            </div>
            <span className={`grid size-10 place-items-center rounded-xl ${surface}`}>
              <span className={`grid size-7 place-items-center rounded-lg bg-gradient-to-br ${tone} text-white shadow-sm`}>
              <Icon size={17} aria-hidden="true" />
              </span>
            </span>
          </div>
        </motion.article>
      ))}
    </section>
  )
}
