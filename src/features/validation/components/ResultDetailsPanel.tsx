import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { X } from 'lucide-react'
import type { IdentifierResult } from '../../../types/validation'

interface ResultDetailsPanelProps {
  result: IdentifierResult
  onClose: () => void
}

function DetailField({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="border-b border-line py-3 last:border-0">
      <dt className="text-[11px] font-medium text-muted">{label}</dt>
      <dd className="mt-1 break-words text-sm font-medium text-ink">{value}</dd>
    </div>
  )
}

export function ResultDetailsPanel({ result, onClose }: ResultDetailsPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (!dialog.open) {
      dialog.showModal()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="identifier-details-title"
      onClose={onClose}
      className="m-auto max-h-[min(90vh,760px)] w-[min(720px,calc(100%-24px))] overflow-y-auto rounded-2xl border border-line bg-white p-0 text-ink shadow-[0_24px_80px_-28px_rgba(20,43,74,0.38)] backdrop:bg-navy/35"
    >
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7 sm:py-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal">Identifier details</p>
          <h2 id="identifier-details-title" className="mt-1.5 font-mono text-lg font-semibold tracking-wide text-navy">
            {result.identifier}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close identifier details"
          className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition hover:bg-soft hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
        >
          <X size={17} aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
        <div className="rounded-xl border border-line bg-canvas px-4 py-3">
          <dl className="grid gap-x-6 sm:grid-cols-2">
            <DetailField label="Original input" value={result.originalIdentifier} />
            <DetailField label="Detected entity type" value={result.entityType} />
            <DetailField label="Format check" value={result.formatValid ? 'Format valid' : 'Format invalid'} />
            <DetailField label="Validation status" value={result.status} />
            {result.duplicateOfLine !== undefined && (
              <DetailField label="Duplicate" value={`Matches the entry on line ${result.duplicateOfLine}`} />
            )}
          </dl>
        </div>

        {result.entityType === 'CIN' && result.decodedCin && (
          <section aria-labelledby="cin-details-heading">
            <h3 id="cin-details-heading" className="text-sm font-semibold text-navy">Decoded CIN fields</h3>
            <dl className="mt-2 grid gap-x-6 sm:grid-cols-2">
              <DetailField label="Listing status" value={result.decodedCin.listingStatus ?? `Unrecognised (${result.decodedCin.listingCode ?? 'missing'})`} />
              <DetailField label="Industry code" value={result.decodedCin.industryCode ?? 'Unavailable'} />
              <DetailField
                label="State"
                value={
                  result.decodedCin.stateName ??
                  (result.decodedCin.stateCode
                    ? `Unrecognised code: ${result.decodedCin.stateCode}`
                    : 'Unavailable')
                }
              />
              <DetailField label="Incorporation year" value={result.decodedCin.incorporationYear ?? 'Unavailable'} />
              <DetailField
                label="Company classification"
                value={
                  result.decodedCin.classificationName ??
                  (result.decodedCin.classificationCode
                    ? `Unrecognised code: ${result.decodedCin.classificationCode}`
                    : 'Unavailable')
                }
              />
              <DetailField label="ROC registration number" value={result.decodedCin.registrationNumber ?? 'Unavailable'} />
            </dl>
          </section>
        )}

        {result.entityType === 'LLPIN' && (
          <section className="rounded-xl border border-[#d8eeec] bg-[#f4fbfa] p-4">
            <h3 className="text-sm font-semibold text-navy">LLPIN format information</h3>
            <p className="mt-2 text-xs leading-5 text-muted">
              The format consists of three letters and four digits. State, incorporation year, company classification, and ROC registration details are not decoded from this identifier.
            </p>
          </section>
        )}

        <section aria-labelledby="validation-notes-heading">
          <h3 id="validation-notes-heading" className="text-sm font-semibold text-navy">
            {result.issues.length ? 'Validation findings' : 'Validation result'}
          </h3>
          {result.issues.length ? (
            <ul className="mt-2 space-y-2">
              {result.issues.map((issue, index) => (
                <li
                  key={`${issue.code}-${index}`}
                  className={`rounded-lg border px-3.5 py-3 text-xs leading-5 ${
                    issue.severity === 'error'
                      ? 'border-red-100 bg-red-50 text-red-800'
                      : 'border-amber-100 bg-amber-50 text-amber-900'
                  }`}
                >
                  <span className="font-semibold">{issue.severity === 'error' ? 'Error: ' : 'Warning: '}</span>
                  {issue.message}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-xs leading-5 text-muted">The identifier matches the supported format checks.</p>
          )}
        </section>

        <p className="border-t border-line pt-4 text-[11px] leading-5 text-muted">
          Format validity is not proof of an existing, active, or registered entity. No live MCA lookup was performed.
        </p>
      </div>
      </motion.div>
    </dialog>
  )
}
