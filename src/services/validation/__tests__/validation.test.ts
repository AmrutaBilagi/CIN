import { describe, expect, it } from 'vitest'
import { normalizeInput } from '../inputNormalization'
import { validateIdentifiers } from '../validateIdentifiers'

const VALID_CIN = 'L17110MH1973PLC019786'

describe('validateIdentifiers', () => {
  it('accepts a structurally valid CIN and decodes known fields', () => {
    const [result] = validateIdentifiers(VALID_CIN)

    expect(result.entityType).toBe('CIN')
    expect(result.status).toBe('valid')
    expect(result.formatValid).toBe(true)
    expect(result.decodedCin).toMatchObject({
      listingStatus: 'Listed',
      industryCode: '17110',
      stateName: 'Maharashtra',
      incorporationYear: 1973,
      classificationName: 'Public Limited Company',
      registrationNumber: '019786',
    })
  })

  it('reports an incorrect CIN length with the expected and received lengths', () => {
    const [result] = validateIdentifiers('L17110MH1973PLC01978')

    expect(result.status).toBe('invalid')
    expect(result.issues).toContainEqual(
      expect.objectContaining({
        code: 'CIN_LENGTH',
        message: 'Expected 21 characters; received 20.',
      }),
    )
  })

  it('rejects a listing character outside L and U', () => {
    const [result] = validateIdentifiers(`X${VALID_CIN.slice(1)}`)

    expect(result.issues).toContainEqual(
      expect.objectContaining({ code: 'CIN_LISTING_STATUS', severity: 'error' }),
    )
  })

  it('rejects a state segment that is not two letters', () => {
    const [result] = validateIdentifiers('L17110111973PLC019786')

    expect(result.issues).toContainEqual(
      expect.objectContaining({ code: 'CIN_STATE_CODE', severity: 'error' }),
    )
  })

  it('treats a two-letter state code outside the bundled list as a warning', () => {
    const [result] = validateIdentifiers('L17110ZZ1973PLC019786')

    expect(result.status).toBe('warning')
    expect(result.formatValid).toBe(true)
    expect(result.issues).toContainEqual(
      expect.objectContaining({
        code: 'CIN_STATE_UNRECOGNIZED',
        severity: 'warning',
      }),
    )
  })

  it('rejects an out-of-range incorporation year', () => {
    const [result] = validateIdentifiers('L17110MH9999PLC019786')

    expect(result.issues).toContainEqual(
      expect.objectContaining({ code: 'CIN_YEAR_RANGE', severity: 'error' }),
    )
  })

  it('warns on a syntactically valid but unrecognised company classification', () => {
    const [result] = validateIdentifiers('L17110MH1973XYZ019786')

    expect(result.status).toBe('warning')
    expect(result.formatValid).toBe(true)
    expect(result.issues).toContainEqual(
      expect.objectContaining({
        code: 'CIN_CLASSIFICATION_UNRECOGNIZED',
        severity: 'warning',
      }),
    )
  })

  it('accepts a formatted LLPIN without claiming registration verification', () => {
    const [result] = validateIdentifiers('AAA-1234')

    expect(result.entityType).toBe('LLPIN')
    expect(result.status).toBe('valid')
    expect(result.formatValid).toBe(true)
    expect(result.decodedCin).toBeUndefined()
  })

  it('classifies LLPINs beginning with L or U before the CIN prefix heuristic', () => {
    const [result] = validateIdentifiers('LLL-1234')

    expect(result.entityType).toBe('LLPIN')
    expect(result.status).toBe('valid')
  })

  it('rejects an LLPIN with the wrong letter and digit structure', () => {
    const [result] = validateIdentifiers('AA-12345')

    expect(result.entityType).toBe('LLPIN')
    expect(result.status).toBe('invalid')
    expect(result.issues).toContainEqual(
      expect.objectContaining({ code: 'LLPIN_FORMAT', severity: 'error' }),
    )
  })

  it('returns no results for empty or whitespace-only input', () => {
    expect(validateIdentifiers('')).toEqual([])
    expect(validateIdentifiers(' \r\n\t\n')).toEqual([])
  })

  it('trims surrounding whitespace and normalizes lowercase input', () => {
    const normalized = normalizeInput(`  ${VALID_CIN.toLowerCase()}  \r\n\n  aaa-1234 `)

    expect(normalized).toEqual([
      {
        identifier: VALID_CIN,
        originalIdentifier: VALID_CIN.toLowerCase(),
        lineNumber: 1,
      },
      {
        identifier: 'AAA-1234',
        originalIdentifier: 'aaa-1234',
        lineNumber: 3,
      },
    ])
  })

  it('flags normalized and differently formatted duplicates', () => {
    const results = validateIdentifiers(' AAA-1234 \naaa1234')

    expect(results).toHaveLength(2)
    expect(results[0].status).toBe('valid')
    expect(results[1].status).toBe('warning')
    expect(results[1].duplicateOfLine).toBe(1)
    expect(results[1].issues).toContainEqual(
      expect.objectContaining({ code: 'IDENTIFIER_DUPLICATE' }),
    )
  })

  it('classifies mixed CIN and LLPIN values independently', () => {
    const results = validateIdentifiers(`${VALID_CIN}\nAAA-1234`)

    expect(results.map((result) => result.entityType)).toEqual(['CIN', 'LLPIN'])
    expect(results.every((result) => result.formatValid)).toBe(true)
  })

  it('validates hundreds of identifiers in a single pass', () => {
    const input = Array.from(
      { length: 500 },
      (_, index) => `L17110MH1973PLC${String(index).padStart(6, '0')}`,
    ).join('\n')
    const results = validateIdentifiers(input)

    expect(results).toHaveLength(500)
    expect(results.every((result) => result.formatValid)).toBe(true)
    expect(results[499].identifier).toBe('L17110MH1973PLC000499')
  })
})
