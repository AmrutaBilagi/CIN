import type { DecodedCin, ValidationIssue } from '../../types/validation'
import { createError, createWarning } from './errorGeneration'
import {
  COMPANY_CLASSIFICATIONS,
  LISTING_STATUSES,
  STATE_CODES,
} from './reference/referenceData'

const CIN_LENGTH = 21

export interface CinValidation {
  formatValid: boolean
  decoded: DecodedCin
  issues: ValidationIssue[]
}

export function validateCin(identifier: string): CinValidation {
  const issues: ValidationIssue[] = []

  if (identifier.length !== CIN_LENGTH) {
    issues.push(
      createError(
        'CIN_LENGTH',
        `Expected 21 characters; received ${identifier.length}.`,
      ),
    )
  }

  const listingCode = identifier.slice(0, 1)
  if (listingCode && !LISTING_STATUSES[listingCode]) {
    issues.push(
      createError(
        'CIN_LISTING_STATUS',
        `Listing status must be L (listed) or U (unlisted); received "${listingCode}".`,
      ),
    )
  }

  const industryCode = identifier.slice(1, 6)
  if (industryCode.length === 5 && !/^\d{5}$/.test(industryCode)) {
    issues.push(
      createError(
        'CIN_INDUSTRY_CODE',
        `Industry code must contain five digits; received "${industryCode}".`,
      ),
    )
  }

  const stateCode = identifier.slice(6, 8)
  if (stateCode.length === 2) {
    if (!/^[A-Z]{2}$/.test(stateCode)) {
      issues.push(
        createError(
          'CIN_STATE_CODE',
          `State code must contain two letters; received "${stateCode}".`,
        ),
      )
    } else if (!STATE_CODES[stateCode]) {
      issues.push(
        createWarning(
          'CIN_STATE_UNRECOGNIZED',
          `State code "${stateCode}" is not in the bundled reference list. Its format is valid, but the code could not be decoded.`,
        ),
      )
    }
  }

  const yearSegment = identifier.slice(8, 12)
  if (yearSegment.length === 4) {
    if (!/^\d{4}$/.test(yearSegment)) {
      issues.push(
        createError(
          'CIN_YEAR_FORMAT',
          `Incorporation year must contain four digits; received "${yearSegment}".`,
        ),
      )
    } else {
      const year = Number(yearSegment)
      const currentYear = new Date().getFullYear()
      if (year < 1857 || year > currentYear) {
        issues.push(
          createError(
            'CIN_YEAR_RANGE',
            `Incorporation year must be between 1857 and ${currentYear}; received ${year}.`,
          ),
        )
      }
    }
  }

  const classificationCode = identifier.slice(12, 15)
  if (classificationCode.length === 3) {
    if (!/^[A-Z]{3}$/.test(classificationCode)) {
      issues.push(
        createError(
          'CIN_CLASSIFICATION_FORMAT',
          `Company classification must contain three letters; received "${classificationCode}".`,
        ),
      )
    } else if (!COMPANY_CLASSIFICATIONS[classificationCode]) {
      issues.push(
        createWarning(
          'CIN_CLASSIFICATION_UNRECOGNIZED',
          `Company classification "${classificationCode}" is not in the bundled reference list. The code is retained for review.`,
        ),
      )
    }
  }

  const registrationNumber = identifier.slice(15, 21)
  if (registrationNumber.length === 6 && !/^\d{6}$/.test(registrationNumber)) {
    issues.push(
      createError(
        'CIN_REGISTRATION_NUMBER',
        `Registration number must contain six digits; received "${registrationNumber}".`,
      ),
    )
  }

  return {
    formatValid: !issues.some((issue) => issue.severity === 'error'),
    decoded: {
      listingCode: listingCode || undefined,
      listingStatus: LISTING_STATUSES[listingCode],
      industryCode: industryCode || undefined,
      stateCode: stateCode || undefined,
      stateName: STATE_CODES[stateCode],
      incorporationYear:
        /^\d{4}$/.test(yearSegment) ? Number(yearSegment) : undefined,
      classificationCode: classificationCode || undefined,
      classificationName: COMPANY_CLASSIFICATIONS[classificationCode],
      registrationNumber: registrationNumber || undefined,
    },
    issues,
  }
}
