export type EntityType = 'CIN' | 'LLPIN' | 'UNKNOWN'
export type ValidationStatus = 'valid' | 'invalid' | 'warning'
export type IssueSeverity = 'error' | 'warning'

export interface ValidationIssue {
  code: string
  message: string
  severity: IssueSeverity
}

export interface DecodedCin {
  listingCode?: string
  listingStatus?: string
  industryCode?: string
  stateCode?: string
  stateName?: string
  incorporationYear?: number
  classificationCode?: string
  classificationName?: string
  registrationNumber?: string
}

export interface IdentifierResult {
  identifier: string
  originalIdentifier: string
  lineNumber: number
  entityType: EntityType
  status: ValidationStatus
  formatValid: boolean
  issues: ValidationIssue[]
  duplicateOfLine?: number
  decodedCin?: DecodedCin
}
