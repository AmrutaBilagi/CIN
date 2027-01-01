import type { ValidationIssue } from '../../types/validation'
import { createError } from './errorGeneration'

const LLPIN_PATTERN = /^[A-Z]{3}-?\d{4}$/

export interface LlpinValidation {
  formatValid: boolean
  issues: ValidationIssue[]
}

export function validateLlpin(identifier: string): LlpinValidation {
  if (LLPIN_PATTERN.test(identifier)) {
    return { formatValid: true, issues: [] }
  }

  return {
    formatValid: false,
    issues: [
      createError(
        'LLPIN_FORMAT',
        'Expected three letters followed by four digits, with an optional hyphen (for example, AAA-1234).',
      ),
    ],
  }
}
