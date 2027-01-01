import { useMemo, useState } from 'react'
import { AlertTriangle, CircleCheck, CircleX, Download } from 'lucide-react'
import type { IdentifierResult, ValidationStatus } from '../../../types/validation'
import { ResultDetailsPanel } from './ResultDetailsPanel'
import { serializeValidationResults } from '../../../utils/validationCsv'

type SortKey =
  | 'lineNumber'
  | 'identifier'
  | 'entityType'
  | 'status'
  | 'listingStatus'
  | 'state'
  | 'year'
  | 'classification'

type SortDirection = 'ascending' | 'descending'
type StatusFilter = 'all' | ValidationStatus
type EntityFilter = 'all' | 'CIN' | 'LLPIN' | 'UNKNOWN'

interface ValidationResultsProps {
  results: IdentifierResult[]
}

function statusLabel(status: ValidationStatus) {
  if (status === 'valid') return 'Valid format'
  if (status === 'invalid') return 'Invalid format'
  return 'Review warning'
}

function statusClass(status: ValidationStatus) {
  if (status === 'valid') return 'border-green-200 bg-green-50 text-green-800'
  if (status === 'invalid') return 'border-red-200 bg-red-50 text-red-800'
  return 'border-amber-200 bg-amber-50 text-amber-900'
}

function valueFor(result: IdentifierResult, key: SortKey): string | number {
  switch (key) {
    case 'lineNumber':
      return result.lineNumber
    case 'identifier':
      return result.identifier
    case 'entityType':
      return result.entityType
    case 'status':
      return result.status
    case 'listingStatus':
      return result.decodedCin?.listingStatus ?? ''
    case 'state':
      return result.decodedCin?.stateName ?? result.decodedCin?.stateCode ?? ''
    case 'year':
      return result.decodedCin?.incorporationYear ?? 0
    case 'classification':
      return result.decodedCin?.classificationName ?? result.decodedCin?.classificationCode ?? ''
  }
}

function ResultStatus({ status }: { status: ValidationStatus }) {
  const Icon = status === 'valid' ? CircleCheck : status === 'invalid' ? CircleX : AlertTriangle
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold ${statusClass(status)}`}>
      <Icon size={12} aria-hidden="true" />
      {statusLabel(status)}
    </span>
  )
}

export function ValidationResults({ results }: ValidationResultsProps) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [entityFilter, setEntityFilter] = useState<EntityFilter>('all')
  const [sortKey, setSortKey] = useState<SortKey>('lineNumber')
  const [sortDirection, setSortDirection] = useState<SortDirection>('ascending')
  const [page, setPage] = useState(1)
  const [selectedResult, setSelectedResult] = useState<IdentifierResult | null>(null)
  const [copyFeedback, setCopyFeedback] = useState('')
  const [exportFeedback, setExportFeedback] = useState('')
  const pageSize = 10

  const filteredResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const filtered = results.filter((result) => {
      const matchesStatus = statusFilter === 'all' || result.status === statusFilter
      const matchesEntity = entityFilter === 'all' || result.entityType === entityFilter
      const searchable = [
        result.identifier,
        result.originalIdentifier,
        result.entityType,
        result.status,
        result.decodedCin?.stateCode,
        result.decodedCin?.stateName,
        result.decodedCin?.classificationCode,
        result.decodedCin?.classificationName,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return matchesStatus && matchesEntity && searchable.includes(normalizedQuery)
    })

    return filtered.sort((left, right) => {
      const leftValue = valueFor(left, sortKey)
      const rightValue = valueFor(right, sortKey)
      const order =
        typeof leftValue === 'number' && typeof rightValue === 'number'
          ? leftValue - rightValue
          : String(leftValue).localeCompare(String(rightValue))
      return sortDirection === 'ascending' ? order : -order
    })
  }, [entityFilter, query, results, sortDirection, sortKey, statusFilter])

  const pageCount = Math.max(1, Math.ceil(filteredResults.length / pageSize))
  const visibleResults = filteredResults.slice((page - 1) * pageSize, page * pageSize)

  function changeSort(nextKey: SortKey) {
    setPage(1)
    if (sortKey === nextKey) {
      setSortDirection((direction) => (direction === 'ascending' ? 'descending' : 'ascending'))
    } else {
      setSortKey(nextKey)
      setSortDirection('ascending')
    }
  }

  function sortHeading(label: string, key: SortKey) {
    const active = sortKey === key
    const direction = active ? sortDirection : 'none'
    return (
      <th scope="col" aria-sort={direction} className="px-3 py-3 text-left">
        <button
          type="button"
          onClick={() => changeSort(key)}
          className="inline-flex items-center gap-1 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.08em] text-muted transition hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
        >
          {label}
          <span aria-hidden="true">{active ? (sortDirection === 'ascending' ? '↑' : '↓') : '↕'}</span>
        </button>
      </th>
    )
  }

  function renderState(result: IdentifierResult) {
    if (result.entityType !== 'CIN' || !result.decodedCin) return 'Not encoded'
    return result.decodedCin.stateName ?? result.decodedCin.stateCode ?? 'Unavailable'
  }

  function renderYear(result: IdentifierResult) {
    if (result.entityType !== 'CIN') return 'Not encoded'
    return result.decodedCin?.incorporationYear ?? 'Unavailable'
  }

  function renderClassification(result: IdentifierResult) {
    if (result.entityType !== 'CIN' || !result.decodedCin) return 'Not encoded'
    return (
      result.decodedCin.classificationName ??
      result.decodedCin.classificationCode ??
      'Unavailable'
    )
  }

  function renderListing(result: IdentifierResult) {
    if (result.entityType !== 'CIN' || !result.decodedCin) return 'Not encoded'
    return (
      result.decodedCin.listingStatus ??
      (result.decodedCin.listingCode
        ? `Unknown (${result.decodedCin.listingCode})`
        : 'Unavailable')
    )
  }

  async function copyIdentifier(identifier: string) {
    try {
      await navigator.clipboard.writeText(identifier)
    } catch {
      setCopyFeedback(`Could not copy ${identifier}. Select and copy it manually.`)
      return
    }
    setCopyFeedback(`Copied ${identifier}`)
  }

  function exportResults() {
    try {
      const csv = serializeValidationResults(filteredResults)
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
      const link = document.createElement('a')
      link.href = url
      link.download = 'cinwise-validation-results.csv'
      document.body.append(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
      setExportFeedback(`Exported ${filteredResults.length.toLocaleString()} filtered results.`)
    } catch {
      setExportFeedback('Could not create the CSV file. Please try again.')
    }
  }

  function filterChange<T extends string>(
    setter: (value: T) => void,
    value: T,
  ) {
    setter(value)
    setPage(1)
  }

  return (
    <section aria-labelledby="results-heading" className="mt-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 id="results-heading" className="text-lg font-semibold tracking-tight text-navy">Validation results</h2>
          <p className="mt-1 text-xs text-muted">
            {filteredResults.length.toLocaleString()} of {results.length.toLocaleString()} identifiers
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
          <div className="flex flex-wrap gap-2">
            <label className="sr-only" htmlFor="result-search">Search validation results</label>
            <input
              id="result-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              placeholder="Search identifiers"
              className="h-10 min-w-[180px] flex-1 rounded-lg border border-line bg-white px-3 text-xs text-ink outline-none transition placeholder:text-slate-400 focus:border-teal focus:ring-4 focus:ring-teal/10 sm:flex-none"
            />
            <label className="sr-only" htmlFor="result-status-filter">Filter by validation status</label>
            <select
              id="result-status-filter"
              value={statusFilter}
              onChange={(event) => {
                const value = event.target.value
                if (value === 'all' || value === 'valid' || value === 'invalid' || value === 'warning') {
                  filterChange(setStatusFilter, value)
                }
              }}
              className="h-10 rounded-lg border border-line bg-white px-3 text-xs font-medium text-ink outline-none focus:border-teal focus:ring-4 focus:ring-teal/10"
            >
              <option value="all">All statuses</option>
              <option value="valid">Valid format</option>
              <option value="invalid">Invalid format</option>
              <option value="warning">Warnings</option>
            </select>
            <label className="sr-only" htmlFor="result-entity-filter">Filter by entity type</label>
            <select
              id="result-entity-filter"
              value={entityFilter}
              onChange={(event) => {
                const value = event.target.value
                if (value === 'all' || value === 'CIN' || value === 'LLPIN' || value === 'UNKNOWN') {
                  filterChange(setEntityFilter, value)
                }
              }}
              className="h-10 rounded-lg border border-line bg-white px-3 text-xs font-medium text-ink outline-none focus:border-teal focus:ring-4 focus:ring-teal/10"
            >
              <option value="all">All types</option>
              <option value="CIN">CIN</option>
              <option value="LLPIN">LLPIN</option>
              <option value="UNKNOWN">Unknown</option>
            </select>
          </div>
          <button
            type="button"
            onClick={exportResults}
            disabled={filteredResults.length === 0}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-xs font-semibold text-navy transition hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download size={14} aria-hidden="true" />
            Export CSV
          </button>
        </div>
      </div>

      {exportFeedback && (
        <p role="status" className="mt-3 rounded-lg border border-line bg-white px-3 py-2 text-xs text-muted">
          {exportFeedback}
        </p>
      )}
      {copyFeedback && (
        <p role="status" className="mt-3 rounded-lg border border-line bg-white px-3 py-2 text-xs text-muted">
          {copyFeedback}
        </p>
      )}

      {filteredResults.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
          <p className="text-sm font-semibold text-navy">No matching identifiers</p>
          <p className="mt-1.5 text-xs text-muted">Try another search term or adjust the filters.</p>
        </div>
      ) : (
        <>
          <div className="mt-4 hidden overflow-x-auto rounded-xl border border-line bg-white md:block">
            <table className="w-full min-w-[940px] border-collapse text-left">
              <thead className="border-b border-line bg-[#fbfcfe]">
                <tr>
                  {sortHeading('No.', 'lineNumber')}
                  {sortHeading('Identifier', 'identifier')}
                  {sortHeading('Entity type', 'entityType')}
                  {sortHeading('Validation status', 'status')}
                  {sortHeading('Listing status', 'listingStatus')}
                  {sortHeading('State', 'state')}
                  {sortHeading('Year', 'year')}
                  {sortHeading('Classification', 'classification')}
                  <th scope="col" className="px-3 py-3 text-[10px] font-bold uppercase tracking-[0.08em] text-muted">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {visibleResults.map((result) => (
                  <tr key={`${result.lineNumber}-${result.identifier}`} className="transition hover:bg-[#fbfcfe]">
                    <td className="px-3 py-3 text-xs tabular-nums text-muted">{result.lineNumber}</td>
                    <td className="px-3 py-3 font-mono text-xs font-semibold tracking-wide text-navy">{result.identifier}</td>
                    <td className="px-3 py-3 text-xs text-ink">{result.entityType}</td>
                    <td className="px-3 py-3"><ResultStatus status={result.status} /></td>
                    <td className="px-3 py-3 text-xs text-muted">{renderListing(result)}</td>
                    <td className="px-3 py-3 text-xs text-muted">{renderState(result)}</td>
                    <td className="px-3 py-3 text-xs tabular-nums text-muted">{renderYear(result)}</td>
                    <td className="px-3 py-3 text-xs text-muted">{renderClassification(result)}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedResult(result)}
                          className="text-xs font-semibold text-teal hover:text-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                        >
                          View details
                        </button>
                        <button
                          type="button"
                          onClick={() => void copyIdentifier(result.identifier)}
                          aria-label={`Copy ${result.identifier}`}
                          className="rounded px-1.5 py-1 text-xs font-semibold text-muted hover:bg-soft hover:text-navy focus-visible:outline-2 focus-visible:outline-teal"
                        >
                          Copy
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 grid gap-3 md:hidden">
            {visibleResults.map((result) => (
              <article key={`${result.lineNumber}-${result.identifier}`} className="rounded-xl border border-line bg-white p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold tracking-wide text-navy break-all">{result.identifier}</p>
                    <p className="mt-1 text-[11px] text-muted">Line {result.lineNumber} <span className="mx-1">·</span> {result.entityType}</p>
                  </div>
                  <ResultStatus status={result.status} />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-line pt-3">
                  <div><dt className="text-[10px] text-muted">Listing status</dt><dd className="mt-0.5 text-xs text-ink">{renderListing(result)}</dd></div>
                  <div><dt className="text-[10px] text-muted">State</dt><dd className="mt-0.5 text-xs text-ink">{renderState(result)}</dd></div>
                  <div><dt className="text-[10px] text-muted">Year</dt><dd className="mt-0.5 text-xs text-ink">{renderYear(result)}</dd></div>
                  <div><dt className="text-[10px] text-muted">Classification</dt><dd className="mt-0.5 text-xs text-ink">{renderClassification(result)}</dd></div>
                </dl>
                <div className="mt-3 flex gap-4 border-t border-line pt-3">
                  <button type="button" onClick={() => setSelectedResult(result)} className="text-xs font-semibold text-teal">View details</button>
                  <button type="button" onClick={() => void copyIdentifier(result.identifier)} className="text-xs font-semibold text-muted">Copy identifier</button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted">
              Showing {Math.min((page - 1) * pageSize + 1, filteredResults.length)}–
              {Math.min(page * pageSize, filteredResults.length)} of {filteredResults.length.toLocaleString()}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page === 1}
                className="h-9 rounded-lg border border-line bg-white px-3 text-xs font-semibold text-navy transition hover:bg-soft disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <span className="min-w-[72px] text-center text-xs tabular-nums text-muted">Page {page} of {pageCount}</span>
              <button
                type="button"
                onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
                disabled={page === pageCount}
                className="h-9 rounded-lg border border-line bg-white px-3 text-xs font-semibold text-navy transition hover:bg-soft disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}

      {selectedResult && (
        <ResultDetailsPanel
          result={selectedResult}
          onClose={() => setSelectedResult(null)}
        />
      )}
    </section>
  )
}
