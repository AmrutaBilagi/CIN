export interface NormalizedIdentifier {
  identifier: string
  originalIdentifier: string
  lineNumber: number
}

export function normalizeInput(input: string): NormalizedIdentifier[] {
  const lines = input.split(/\r\n?|\n/)
  const identifiers: NormalizedIdentifier[] = []

  for (let index = 0; index < lines.length; index += 1) {
    const originalIdentifier = lines[index].trim()
    if (originalIdentifier) {
      identifiers.push({
        identifier: originalIdentifier.toUpperCase(),
        originalIdentifier,
        lineNumber: index + 1,
      })
    }
  }

  return identifiers
}
