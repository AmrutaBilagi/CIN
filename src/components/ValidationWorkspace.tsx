import { useMemo, useState } from 'react'
import type { ChangeEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ClipboardPaste, Eraser, FileUp, Info, LoaderCircle, ShieldCheck, Sparkles } from 'lucide-react'
import { AnalyticsDashboard } from '../features/validation/components/AnalyticsDashboard'
import { ValidationResults } from '../features/validation/components/ValidationResults'
import { parseIdentifierFile } from '../utils/identifierFile'
import { validateIdentifiers } from '../services/validation/validateIdentifiers'
import type { IdentifierResult } from '../types/validation'

const SAMPLE_INPUT = 'L17110MH1973PLC019786\nAAA-1234'

export function ValidationWorkspace() {
  const [input, setInput] = useState('')
  const [results, setResults] = useState<IdentifierResult[]>([])
  const [submitError, setSubmitError] = useState('')
  const [fileMessage, setFileMessage] = useState<{ kind: 'success' | 'error'; message: string } | null>(null)
  const [isValidating, setIsValidating] = useState(false)
  const identifiers = useMemo(
    () => input.split(/\r?\n/).filter((line) => line.trim().length > 0),
    [input],
  )

  function updateInput(value: string) {
    setInput(value)
    setResults([])
    setSubmitError('')
    setFileMessage(null)
  }

  async function importFile(event: ChangeEvent<HTMLInputElement>) {
    const fileInput = event.currentTarget
    const file = fileInput.files?.[0]
    if (!file) return

    try {
      const importedIdentifiers = parseIdentifierFile(file.name, await file.text())
      if (importedIdentifiers.length === 0) {
        throw new Error('No identifiers were found in that file.')
      }

      const existingInput = input.trimEnd()
      const nextInput = existingInput.trim()
        ? `${existingInput}\n${importedIdentifiers.join('\n')}`
        : importedIdentifiers.join('\n')
      updateInput(nextInput)
      setFileMessage({
        kind: 'success',
        message: `Added ${importedIdentifiers.length.toLocaleString()} identifiers from ${file.name}.`,
      })
    } catch (error) {
      setFileMessage({
        kind: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Could not read the file. Choose a readable CSV or TXT file.',
      })
    } finally {
      fileInput.value = ''
    }
  }

  function validateInput() {
    if (!input.trim()) {
      setResults([])
      setSubmitError('Enter at least one CIN or LLPIN to validate.')
      return
    }

    const inputToValidate = input
    setIsValidating(true)
    window.requestAnimationFrame(() => {
      try {
        setResults(validateIdentifiers(inputToValidate))
        setSubmitError('')
      } finally {
        setIsValidating(false)
      }
    })
  }

  function exploreSample() {
    setInput(SAMPLE_INPUT)
    setResults(validateIdentifiers(SAMPLE_INPUT))
    setSubmitError('')
    setFileMessage(null)
  }

  return (
    <section id="validator" className="relative overflow-hidden bg-[#f5f7ff] px-4 py-16 sm:px-8 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-20 size-[360px] rounded-full bg-violet-200/30 blur-[90px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 size-[340px] rounded-full bg-cyan-100/50 blur-[90px]" />
      <div className="relative mx-auto max-w-[1160px]">
        <div className="mx-auto max-w-[640px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-blue-700 shadow-sm">
            <span className="size-1.5 rounded-full bg-teal-500" />
            CINwise workspace
          </span>
          <h2 className="mt-4 text-[30px] font-bold tracking-[-0.04em] text-slate-950 sm:text-[38px]">
            Your corporate identity command center.
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-[15px]">
            Paste, validate, and review CINs and LLPINs with useful checks and clear, explainable results.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35 }}
          className="mt-9 rounded-[25px] bg-gradient-to-br from-blue-200 via-violet-100 to-teal-100 p-px shadow-[0_26px_75px_-50px_rgba(59,130,246,0.5)]"
        >
        <div className="rounded-[24px] bg-white/95 p-4 backdrop-blur sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-blue-100 to-violet-100 text-blue-700">
                  <Sparkles size={16} aria-hidden="true" />
                </span>
                <div>
                  <label htmlFor="identifier-input" className="text-sm font-bold text-slate-900">
                    Add your identifiers
                  </label>
                  <p className="mt-0.5 text-xs leading-5 text-slate-500">
                    One CIN or LLPIN per line. We’ll take it from here.
                  </p>
                </div>
                </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                id="identifier-file"
                type="file"
                accept=".csv,.txt,text/csv,text/plain"
                aria-label="Import a CSV or TXT file"
                onChange={(event) => void importFile(event)}
                disabled={isValidating}
                className="peer sr-only"
              />
              <label
                htmlFor="identifier-file"
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-blue-500 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-500"
              >
                <FileUp size={14} aria-hidden="true" />
                Import file
              </label>
              <button
                type="button"
                onClick={() => updateInput(SAMPLE_INPUT)}
                disabled={isValidating}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:opacity-50"
              >
                <ClipboardPaste size={14} aria-hidden="true" />
                Load sample
              </button>
              <button
                type="button"
                onClick={() => updateInput('')}
                disabled={!input || isValidating}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Eraser size={14} aria-hidden="true" />
                Clear
              </button>
            </div>
          </div>

          <textarea
            id="identifier-input"
            value={input}
            onChange={(event) => updateInput(event.target.value)}
            placeholder={'L17110MH1973PLC019786\nAAA-1234'}
            spellCheck={false}
            disabled={isValidating}
            className="mt-5 min-h-[190px] w-full resize-y rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-4 font-mono text-sm leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-blue-200 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100/80 disabled:cursor-wait disabled:opacity-70 sm:px-5"
            aria-describedby="input-guidance input-metrics"
          />

          <div id="input-guidance" className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-500">
            <Info size={15} className="mt-0.5 shrink-0 text-blue-600" aria-hidden="true" />
            <p>Paste multiple identifiers on separate lines. Leading and trailing spaces are trimmed; imported CSV/TXT entries are appended.</p>
          </div>

          {fileMessage && (
            <p
              role={fileMessage.kind === 'error' ? 'alert' : 'status'}
              className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs leading-5 ${
                fileMessage.kind === 'error'
                ? 'border-rose-100 bg-rose-50 text-rose-800'
                : 'border-teal-100 bg-teal-50 text-teal-800'
              }`}
            >
              {fileMessage.message}
            </p>
          )}

          <div id="input-metrics" className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <p className="text-xs tabular-nums text-slate-500" aria-live="polite">
              {input.length.toLocaleString()} characters <span className="mx-1.5 text-line">·</span>{' '}
              {identifiers.length.toLocaleString()} {identifiers.length === 1 ? 'identifier' : 'identifiers'}
            </p>
            <button
              type="button"
              onClick={() => void validateInput()}
              disabled={isValidating}
              aria-busy={isValidating}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-blue-600 to-violet-600 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-wait disabled:opacity-75"
            >
              {isValidating ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
                  Validating…
                </>
              ) : (
                <>
                  Validate identifiers <ArrowRight size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </div>

          {submitError && (
            <p role="alert" className="mt-4 rounded-xl border border-rose-100 bg-rose-50 px-3.5 py-3 text-xs leading-5 text-rose-800">
              {submitError}
            </p>
          )}
        </div>
        </motion.div>

        <div className="mt-9">
        <AnalyticsDashboard results={results} onLoadSample={exploreSample} />
        </div>
        <AnimatePresence mode="wait" initial={false}>
          {results.length > 0 && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
            <ValidationResults results={results} />
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mx-auto mt-6 flex max-w-[720px] items-start justify-center gap-2 text-center text-xs leading-5 text-slate-500">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal-600" aria-hidden="true" />
          CINwise checks identifier format and decoded fields. It does not confirm registration or current status with the MCA.
        </p>
      </div>
    </section>
  )
}
