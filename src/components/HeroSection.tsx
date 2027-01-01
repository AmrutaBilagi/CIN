import { motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, ArrowRight, BadgeCheck, Fingerprint, ShieldCheck } from 'lucide-react'

const segments = [
  { text: 'L', label: 'LISTING', className: 'from-teal-400 to-emerald-500' },
  { text: '17110', label: 'INDUSTRY', className: 'from-blue-500 to-cyan-500' },
  { text: 'MH', label: 'STATE', className: 'from-violet-500 to-purple-500' },
  { text: '1973', label: 'YEAR', className: 'from-blue-500 to-indigo-500' },
  { text: 'PLC', label: 'CLASS', className: 'from-pink-500 to-rose-500' },
  { text: '019786', label: 'REG. NO.', className: 'from-teal-500 to-cyan-500' },
]

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#f5f7ff]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_5%,rgba(139,92,246,0.12),transparent_38%),radial-gradient(ellipse_at_15%_65%,rgba(20,184,166,0.08),transparent_35%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[0.3] [background-image:linear-gradient(rgba(148,163,184,0.11)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.11)_1px,transparent_1px)] [background-size:42px_42px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-4 py-14 sm:px-7 sm:py-20 lg:grid-cols-[1fr_0.93fr] lg:gap-16 lg:py-[88px]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative z-10 max-w-[640px]"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 text-[10px] font-bold tracking-[0.13em] text-blue-700 shadow-sm backdrop-blur">
            <span className="grid size-5 place-items-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-white">
              <Fingerprint size={12} aria-hidden="true" />
            </span>
            CORPORATE IDENTITY INTELLIGENCE
          </div>
          <h1 className="max-w-[660px] text-[40px] font-bold leading-[1.07] tracking-[-0.055em] text-slate-950 sm:text-[55px] lg:text-[62px]">
            Corporate Identity Intelligence,{' '}
            <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-pink-500 bg-clip-text text-transparent">
              Simplified.
            </span>
          </h1>
          <p className="mt-5 max-w-[550px] text-lg font-semibold leading-7 text-slate-800 sm:text-xl">
            Decode, validate and analyse Indian corporate identities with precision.
          </p>
          <p className="mt-3 max-w-[540px] text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7">
            Make sense of CIN and LLPIN formats, surface input issues, and review supported company details in one focused workspace.
          </p>
          <div className="mt-7 flex flex-col gap-3 min-[430px]:flex-row">
            <a
              href="#validator"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Start validating <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#features"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/85 px-5 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Explore features <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-teal-600" aria-hidden="true" />
              Local format checks
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck size={15} className="text-violet-600" aria-hidden="true" />
              Explainable findings
            </span>
          </div>
        </motion.div>

        <div className="relative mx-auto w-full max-w-[510px]">
          <motion.div
            aria-hidden="true"
            className="absolute -left-7 top-8 size-36 rounded-full bg-blue-300/30 blur-3xl"
            animate={prefersReducedMotion ? undefined : { y: [0, -8, 0], x: [0, 5, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute -right-8 bottom-4 size-40 rounded-full bg-pink-300/30 blur-3xl"
            animate={prefersReducedMotion ? undefined : { y: [0, 10, 0], x: [0, -4, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative rounded-[26px] border border-white/90 bg-white/80 p-4 shadow-[0_35px_90px_-42px_rgba(59,130,246,0.38)] backdrop-blur-xl sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/20">
                  <Fingerprint size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">Identity preview</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">See how a CIN is structured</p>
                </div>
              </div>
              <span className="rounded-full border border-teal-100 bg-teal-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-teal-700">
                21 positions
              </span>
            </div>

            <div className="mt-5 rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-50 to-blue-50/60 p-4 sm:p-5">
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-500">Example CIN</p>
              <p className="mt-2 break-all font-mono text-[15px] font-bold tracking-[0.045em] text-slate-900 sm:text-lg">
                L17110MH1973PLC019786
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-2.5">
                {segments.map((segment, index) => (
                  <motion.div
                    key={segment.label}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.22 + index * 0.055, duration: 0.25 }}
                    className="min-w-0"
                  >
                    <span className={`flex h-9 items-center justify-center rounded-lg bg-gradient-to-br ${segment.className} font-mono text-[11px] font-bold text-white shadow-sm sm:text-xs`}>
                      {segment.text}
                    </span>
                    <span className="mt-1.5 block truncate text-center text-[8px] font-bold tracking-[0.08em] text-slate-500">
                      {segment.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-100 bg-white/90 px-3.5 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">CIN check</p>
                <p className="mt-1 text-xs font-bold text-slate-800">Structure &amp; fields</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-white/90 px-3.5 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">LLPIN check</p>
                <p className="mt-1 text-xs font-bold text-slate-800">Separate format rules</p>
              </div>
            </div>
            <p className="mt-4 text-[10px] leading-5 text-slate-500">
              A format review does not confirm registration or current status with the MCA.
            </p>
          </motion.div>

          {!prefersReducedMotion && (
            <>
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-5 top-[34%] hidden rounded-xl border border-white/80 bg-white/90 px-3 py-2 shadow-lg shadow-slate-900/5 backdrop-blur sm:block"
              >
                <p className="text-[9px] font-bold uppercase tracking-wide text-slate-400">Identifier</p>
                <p className="mt-0.5 font-mono text-xs font-bold text-blue-700">CIN</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 5.7, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-4 bottom-[22%] hidden rounded-xl border border-white/80 bg-white/90 px-3 py-2 shadow-lg shadow-slate-900/5 backdrop-blur sm:block"
              >
                <p className="text-[9px] font-bold uppercase tracking-wide text-slate-400">Format scope</p>
                <p className="mt-0.5 text-xs font-bold text-violet-700">Local review</p>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
