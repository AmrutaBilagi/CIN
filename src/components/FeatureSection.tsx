import { motion } from 'motion/react'
import {
  Activity,
  AlertCircle,
  Building2,
  FileDown,
  Layers3,
  ScanSearch,
} from 'lucide-react'

const features = [
  {
    title: 'Smart CIN decoding',
    description: 'Read listing status, state, year, company class, and registration sequence from supported CIN fields.',
    icon: ScanSearch,
    tone: 'from-blue-500 to-cyan-500',
    halo: 'bg-blue-100',
  },
  {
    title: 'LLPIN recognition',
    description: 'Check LLPIN format separately and clearly see which details are not encoded in the identifier.',
    icon: Building2,
    tone: 'from-teal-500 to-emerald-500',
    halo: 'bg-teal-100',
  },
  {
    title: 'Bulk validation',
    description: 'Paste a list or import a CSV/TXT file to validate and review many identifiers together.',
    icon: Layers3,
    tone: 'from-violet-500 to-purple-500',
    halo: 'bg-violet-100',
  },
  {
    title: 'Actionable findings',
    description: 'See multiple format errors and reference warnings with plain-language explanations.',
    icon: AlertCircle,
    tone: 'from-amber-500 to-orange-500',
    halo: 'bg-amber-100',
  },
  {
    title: 'Instant analytics',
    description: 'Summaries and charts reflect the results of your current validation run, not fabricated history.',
    icon: Activity,
    tone: 'from-pink-500 to-rose-500',
    halo: 'bg-pink-100',
  },
  {
    title: 'Export when ready',
    description: 'Download your filtered results as a CSV for follow-up and internal review.',
    icon: FileDown,
    tone: 'from-indigo-500 to-blue-600',
    halo: 'bg-indigo-100',
  },
]

export function FeatureSection() {
  return (
    <section id="features" aria-labelledby="features-heading" className="bg-white px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1160px]">
        <div className="mx-auto max-w-[620px] text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700">Built for confident review</span>
          <h2 id="features-heading" className="mt-3 text-[28px] font-bold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">
            The details you need, without the noise.
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            Practical tools for reviewing Indian corporate identifiers, from first check to final export.
          </p>
        </div>
        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, description, icon: Icon, tone, halo }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.3, delay: index * 0.045 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_14px_38px_-34px_rgba(15,23,42,0.35)] transition-shadow hover:border-blue-200 hover:shadow-[0_20px_46px_-32px_rgba(59,130,246,0.3)] sm:p-6"
            >
              <span className={`grid size-11 place-items-center rounded-2xl ${halo} transition-transform group-hover:rotate-[-4deg]`}>
                <span className={`grid size-8 place-items-center rounded-xl bg-gradient-to-br ${tone} text-white shadow-md`}>
                  <Icon size={16} aria-hidden="true" />
                </span>
              </span>
              <h3 className="mt-4 text-sm font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-slate-600">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
