import { describe, expect, it } from 'vitest'
import { parseIdentifierFile } from './identifierFile'

describe('parseIdentifierFile', () => {
  it('reads and trims one identifier per TXT line', () => {
    expect(parseIdentifierFile('batch.TXT', '\uFEFF L17110MH1973PLC019786 \r\n\n AAA-1234 ')).toEqual([
      'L17110MH1973PLC019786',
      'AAA-1234',
    ])
  })

  it('selects a named identifier column from CSV', () => {
    expect(
      parseIdentifierFile(
        'batch.csv',
        'Company,CIN / LLPIN\n"Example, Limited",L17110MH1973PLC019786\n"Example LLP",AAA-1234',
      ),
    ).toEqual(['L17110MH1973PLC019786', 'AAA-1234'])
  })

  it('uses the first CSV column when there is no header', () => {
    expect(parseIdentifierFile('batch.csv', 'AAA-1234,LLPIN\nBBB-4567,LLPIN')).toEqual([
      'AAA-1234',
      'BBB-4567',
    ])
  })

  it('rejects unsupported extensions and malformed quoted CSV', () => {
    expect(() => parseIdentifierFile('batch.xlsx', '')).toThrow('Choose a CSV or TXT file.')
    expect(() => parseIdentifierFile('batch.csv', '"unfinished')).toThrow(
      'The CSV file has an unfinished quoted field.',
    )
  })
})
