import { describe, expect, it } from 'vitest'
import { validateIdentifiers } from '../services/validation/validateIdentifiers'
import { serializeValidationResults } from './validationCsv'

describe('serializeValidationResults', () => {
  it('exports result fields and quotes CSV values safely', () => {
    const results = validateIdentifiers(' AAA-1234 \nAA-12345')
    const csv = serializeValidationResults(results)

    expect(csv.startsWith('\uFEFF"Line number","Identifier"')).toBe(true)
    expect(csv).toContain('"AAA-1234","AAA-1234","LLPIN","valid","true"')
    expect(csv).toContain('LLPIN_FORMAT: Expected three letters followed by four digits')
    expect(csv).toContain('"LLPIN_FORMAT: Expected three letters followed by four digits, with an optional hyphen')
  })
})
