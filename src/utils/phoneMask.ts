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

/**
 * Remove a máscara do telefone e garante o DDI 55 do Brasil para links wa.me.
 */
export function normalizeWhatsAppNumberForBrazil(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '').replace(/^0+/, '')
  if (!digits) return ''
  if (digits.startsWith('55') && digits.length >= 12) {
    return digits
  }
  return `55${digits}`
}

/**
 * Formata uma data ISO no padrão "DD/MM/AAAA às HH:mm".
 */
export function formatDateTimePtBr(isoString: string): string {
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return 'Data indisponível'

  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')

  return `${day}/${month}/${year} às ${hours}:${minutes}`
}
