import type { IdentifierResult } from '../types/validation'

const HEADERS = [
  'Line number',
  'Identifier',
  'Original input',
  'Entity type',
  'Validation status',
  'Format valid',
  'Duplicate of line',
  'Listing status',
  'Industry code',
  'State code',
  'State name',
  'Incorporation year',
  'Company classification code',
  'Company classification',
  'Errors',
  'Warnings',
]

function csvCell(value: string | number | boolean | undefined): string {
  const text = value === undefined ? '' : String(value)
  return `"${text.replace(/"/g, '""')}"`
}

export function serializeValidationResults(results: IdentifierResult[]): string {
  const rows = results.map((result) => {
    const errors = result.issues
      .filter((issue) => issue.severity === 'error')
      .map((issue) => `${issue.code}: ${issue.message}`)
      .join('; ')
    const warnings = result.issues
      .filter((issue) => issue.severity === 'warning')
      .map((issue) => `${issue.code}: ${issue.message}`)
      .join('; ')

    return [
      result.lineNumber,
      result.identifier,
      result.originalIdentifier,
      result.entityType,
      result.status,
      result.formatValid,
      result.duplicateOfLine,
      result.decodedCin?.listingStatus,
      result.decodedCin?.industryCode,
      result.decodedCin?.stateCode,
      result.decodedCin?.stateName,
      result.decodedCin?.incorporationYear,
      result.decodedCin?.classificationCode,
      result.decodedCin?.classificationName,
      errors,
      warnings,
    ]
      .map(csvCell)
      .join(',')
  })

  return `\uFEFF${HEADERS.map(csvCell).join(',')}\r\n${rows.join('\r\n')}`
}
