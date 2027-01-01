import type { ValidationIssue } from '../../types/validation'

export function createError(code: string, message: string): ValidationIssue {
  return { code, message, severity: 'error' }
}

export function createWarning(code: string, message: string): ValidationIssue {
  return { code, message, severity: 'warning' }
}
