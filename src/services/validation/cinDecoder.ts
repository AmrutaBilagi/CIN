import type { DecodedCin } from '../../types/validation'
import {
  COMPANY_CLASSIFICATIONS,
  LISTING_STATUSES,
  STATE_CODES,
} from './reference/referenceData'

function segment(value: string, start: number, end: number): string | undefined {
  const part = value.slice(start, end)
  return part.length === end - start ? part : undefined
}

export function decodeCin(identifier: string): DecodedCin {
  const listingCode = segment(identifier, 0, 1)
  const industryCode = segment(identifier, 1, 6)
  const stateCode = segment(identifier, 6, 8)
  const yearSegment = segment(identifier, 8, 12)
  const classificationCode = segment(identifier, 12, 15)
  const registrationNumber = segment(identifier, 15, 21)
  const incorporationYear =
    yearSegment && /^\d{4}$/.test(yearSegment) ? Number(yearSegment) : undefined

  return {
    listingCode,
    listingStatus: listingCode ? LISTING_STATUSES[listingCode] : undefined,
    industryCode,
    stateCode,
    stateName: stateCode ? STATE_CODES[stateCode] : undefined,
    incorporationYear,
    classificationCode,
    classificationName: classificationCode
      ? COMPANY_CLASSIFICATIONS[classificationCode]
      : undefined,
    registrationNumber,
  }
}
