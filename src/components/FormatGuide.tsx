import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, BadgeInfo, Building2, MapPin, Tag } from 'lucide-react'

const fields = [
  { range: '1', name: 'Listing status', description: 'Whether the identifier uses the listed or unlisted marker.', icon: BadgeInfo, tone: 'from-teal-500 to-emerald-500' },
  { range: '2–6', name: 'Industry code', description: 'A five-character activity code used in the CIN structure.', icon: Tag, tone: 'from-blue-500 to-cyan-500' },
  { range: '7–8', name: 'State code', description: 'The two-character state or union territory code.', icon: MapPin, tone: 'from-violet-500 to-purple-500' },
  { range: '9–12', name: 'Incorporation year', description: 'The four-digit year represented in the identifier.', icon: Building2, tone: 'from-indigo-500 to-blue-600' },
  { range: '13–15', name: 'Company classification', description: 'The three-character company type marker.', icon: BadgeInfo, tone: 'from-pink-500 to-rose-500' },
  { range: '16–21', name: 'Registration number', description: 'The six-digit registration sequence.', icon: Tag, tone: 'from-teal-500 to-cyan-500' },
]

const segments = [
  { text: 'L', range: '1', label: 'Listing' },
  { text: '17110', range: '2–6', label: 'Industry' },
  { text: 'MH', range: '7–8', label: 'State' },
  { text: '1973', range: '9–12', label: 'Year' },
  { text: 'PLC', range: '13–15', label: 'Class' },
  { text: '019786', range: '16–21', label: 'Reg. no.' },
]

export function FormatGuide() {
  const [selectedRange, setSelectedRange] = useState('1')
  const selectedField = fields.find((field) => field.range === selectedRange) ?? fields[0]
  const SelectedIcon = selectedField.icon

  return (
    <section id="format-guide" className="bg-[#f5f7ff] px-4 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1160px]">
        <div className="max-w-[660px]">
          <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-violet-700">CIN format guide</span>
          <h2 className="mt-3 text-[29px] font-bold tracking-[-0.04em] text-slate-950 sm:text-4xl">
            Explore the structure, character by character.
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
            A CIN has 21 character positions. Select any segment to see what the structure represents.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[24px] border border-white bg-white p-5 shadow-[0_20px_60px_-42px_rgba(59,130,246,0.28)] sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">Example CIN</p>
                <p className="mt-1 font-mono text-lg font-bold tracking-[0.04em] text-slate-900 sm:text-xl">
                  L17110MH1973PLC019786
                </p>
              </div>
              <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-700">
                21 characters
              </span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-2.5">
              {segments.map((segment, index) => {
                const field = fields[index]
                const active = selectedRange === segment.range
                return (
                  <motion.button
                    key={segment.range}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedRange(segment.range)}
                    whileHover={{ y: -2 }}
                    className={`group min-w-0 rounded-xl p-1.5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                      active ? 'bg-blue-50 ring-1 ring-blue-200' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className={`flex h-11 items-center justify-center rounded-lg bg-gradient-to-br ${field.tone} font-mono text-xs font-bold text-white shadow-sm sm:text-sm`}>
                      {segment.text}
                    </span>
                    <span className="mt-2 block truncate text-center text-[9px] font-bold text-slate-700 sm:text-[10px]">
                      {segment.label}
                    </span>
                    <span className="mt-0.5 block text-center text-[9px] font-medium text-slate-400">
                      {segment.range}
                    </span>
                  </motion.button>
                )
              })}
            </div>

            <motion.div
              key={selectedField.name}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="mt-5 flex items-start gap-3 rounded-2xl border border-slate-100 bg-gradient-to-r from-slate-50 to-blue-50/60 p-4"
            >
              <span className={`grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${selectedField.tone} text-white shadow-sm`}>
                <SelectedIcon size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {selectedField.name} <span className="ml-1 font-mono text-[10px] font-semibold text-slate-400">Positions {selectedField.range}</span>
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">{selectedField.description}</p>
              </div>
            </motion.div>
          </div>

          <div className="grid gap-4">
            <article className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-slate-950 via-[#172554] to-blue-950 p-5 text-white shadow-[0_20px_60px_-38px_rgba(30,41,59,0.6)] sm:p-6">
              <div aria-hidden="true" className="absolute -right-10 -top-14 size-40 rounded-full bg-blue-500/20 blur-3xl" />
              <span className="relative inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-blue-200">
                <span className="size-1.5 rounded-full bg-blue-300" />
                CIN
              </span>
              <h3 className="relative mt-3 text-lg font-bold">A structured company identifier</h3>
              <p className="relative mt-2 text-xs leading-5 text-slate-300">
                CIN segments can describe listing, industry, state, year, company class and a registration sequence. Unrecognised reference values should be reviewed rather than assumed invalid.
              </p>
            </article>
            <article className="rounded-[24px] border border-white bg-white p-5 shadow-[0_18px_50px_-40px_rgba(59,130,246,0.25)] sm:p-6">
              <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-teal-700">
                <span className="size-1.5 rounded-full bg-teal-500" />
                LLPIN
              </span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">A separate format for LLPs</h3>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                LLP Identification Numbers are checked separately from CINs. Their format does not encode the same company details, and a well-formed LLPIN is not proof of an active MCA record.
              </p>
            </article>
          </div>
        </div>

        <a
          href="#validator"
          className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-700 transition hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          Try an identifier <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
