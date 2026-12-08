/**
 * Formata números de telefone brasileiros no padrão (00) 00000-0000
 * (ou (00) 0000-0000 para números fixos de 10 dígitos).
 */
export function formatBrazilianPhone(rawValue: string): string {
  const digits = rawValue.replace(/\D/g, '').slice(0, 11)

  if (digits.length === 0) return ''
  if (digits.length <= 2) return `(${digits}`
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`
}

export function isValidBrazilianPhone(formattedValue: string): boolean {
  const digits = formattedValue.replace(/\D/g, '')
  return digits.length === 10 || digits.length === 11
}
