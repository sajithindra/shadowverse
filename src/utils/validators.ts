/**
 * Shared input and string validation utilities.
 */

export function isValidEmail(email: string): boolean {
  if (!email) return false
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email.trim())
}

export function isDomainAuthorized(email: string, domain: string): boolean {
  if (!email || !domain) return false
  const normalized = email.trim().toLowerCase()
  if (!isValidEmail(normalized)) return false
  const emailDomain = normalized.slice(normalized.lastIndexOf('@') + 1)
  return emailDomain === domain.toLowerCase().replace(/^@/, '')
}

export function isValidPhone(phone: string): boolean {
  if (!phone) return false
  const cleaned = phone.replace(/[\s\-\(\)]/g, '')
  return /^\+?\d{10,15}$/.test(cleaned)
}

/** Normalize phone numbers to last 10 digits (when >= 10 digits) for consistent matching. */
export function normalizePhone(phone: string): string {
  if (!phone) return ''
  const digits = phone.replace(/\D/g, '')
  if (digits.length >= 10) return digits.slice(-10)
  return digits
}

export function isValidName(name: string): boolean {
  if (!name) return false
  return name.trim().length >= 2
}
