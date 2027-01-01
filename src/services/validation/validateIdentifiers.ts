import type {
  EntityType,
  IdentifierResult,
  ValidationIssue,
  ValidationStatus,
} from '../../types/validation'
import { validateCin } from './cinValidator'
import { createError, createWarning } from './errorGeneration'
import { normalizeInput } from './inputNormalization'
import { validateLlpin } from './llpinValidator'

function classifyIdentifier(identifier: string): EntityType {
  if (/^[A-Z]{1,4}-?\d{0,6}$/.test(identifier) && /\d/.test(identifier)) {
    return 'LLPIN'
  }

  if (identifier.length === 21 || /^[LU]/.test(identifier)) {
    return 'CIN'
  }

  return 'UNKNOWN'
}

function statusFromIssues(issues: ValidationIssue[]): ValidationStatus {
  if (issues.some((issue) => issue.severity === 'error')) {
    return 'invalid'
  }
  return issues.length > 0 ? 'warning' : 'valid'
}

function duplicateKey(identifier: string, entityType: EntityType): string {
  return entityType === 'LLPIN' ? identifier.replace('-', '') : identifier
}

export function validateIdentifiers(input: string): IdentifierResult[] {
  const normalized = normalizeInput(input)
  const firstSeenLine = new Map<string, number>()

  return normalized.map(({ identifier, originalIdentifier, lineNumber }) => {
    const entityType = classifyIdentifier(identifier)
    const issues: ValidationIssue[] = []
    let formatValid = false
    let decodedCin: IdentifierResult['decodedCin']

    if (entityType === 'CIN') {
      const result = validateCin(identifier)
      formatValid = result.formatValid
      decodedCin = result.decoded
      issues.push(...result.issues)
    } else if (entityType === 'LLPIN') {
      const result = validateLlpin(identifier)
      formatValid = result.formatValid
      issues.push(...result.issues)
    } else {
      issues.push(
        createError(
          'IDENTIFIER_TYPE_UNKNOWN',
          'Could not identify this entry as a CIN or LLPIN. Check the identifier and try again.',
        ),
      )
    }

    const key = duplicateKey(identifier, entityType)
    const firstLine = firstSeenLine.get(key)
    if (firstLine !== undefined) {
      issues.push(
        createWarning(
          'IDENTIFIER_DUPLICATE',
          `Duplicate of the identifier on line ${firstLine}.`,
        ),
      )
    } else {
      firstSeenLine.set(key, lineNumber)
    }

    return {
      identifier,
      originalIdentifier,
      lineNumber,
      entityType,
      status: statusFromIssues(issues),
      formatValid,
      issues,
      duplicateOfLine: firstLine,
      decodedCin,
    }
  })
}
