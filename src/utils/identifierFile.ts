function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index]

    if (inQuotes) {
      if (character === '"' && text[index + 1] === '"') {
        field += '"'
        index += 1
      } else if (character === '"') {
        inQuotes = false
      } else {
        field += character
      }
      continue
    }

    if (character === '"' && field.length === 0) {
      inQuotes = true
    } else if (character === ',') {
      row.push(field)
      field = ''
    } else if (character === '\n' || character === '\r') {
      row.push(field)
      rows.push(row)
      row = []
      field = ''
      if (character === '\r' && text[index + 1] === '\n') index += 1
    } else {
      field += character
    }
  }

  if (inQuotes) {
    throw new Error('The CSV file has an unfinished quoted field.')
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field)
    rows.push(row)
  }

  return rows
}

function isIdentifierHeader(value: string): boolean {
  const normalized = value.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
  return [
    'identifier',
    'cin',
    'llpin',
    'cinllpin',
    'corporateidentitynumber',
    'llpidentificationnumber',
  ].includes(normalized)
}

function looksLikeIdentifier(value: string): boolean {
  const normalized = value.trim().toUpperCase()
  return normalized.length === 21 || /^[A-Z]{1,4}-?\d{0,6}$/.test(normalized)
}

export function parseIdentifierFile(fileName: string, contents: string): string[] {
  const normalizedContents = contents.replace(/^\uFEFF/, '')
  const extension = fileName.split('.').pop()?.toLowerCase()

  if (extension === 'txt') {
    return normalizedContents
      .split(/\r\n?|\n/)
      .map((line) => line.trim())
      .filter(Boolean)
  }

  if (extension !== 'csv') {
    throw new Error('Choose a CSV or TXT file.')
  }

  const rows = parseCsv(normalizedContents)
  if (rows.length === 0) return []

  const candidateHeaderColumn = rows[0].findIndex(isIdentifierHeader)
  const hasHeader =
    candidateHeaderColumn >= 0 && !looksLikeIdentifier(rows[0][0] ?? '')
  const dataRows = hasHeader ? rows.slice(1) : rows
  const identifierColumn = hasHeader ? candidateHeaderColumn : 0

  return dataRows
    .map((row) => row[identifierColumn]?.trim() ?? '')
    .filter(Boolean)
}
