const LETTERS_AND_ALLOWED = /^[\p{L}]+(?:[ .'-]+[\p{L}]+)*\.?$/u

export function validateProfileField(value, field) {
  const trimmed = typeof value === 'string' ? value.trim() : ''
  const label = field === 'location' ? 'city' : 'name'

  if (!trimmed) {
    return {
      ok: false,
      value: '',
      error: field === 'location' ? 'Please enter your city' : 'Please enter your name',
    }
  }

  if (!LETTERS_AND_ALLOWED.test(trimmed)) {
    return {
      ok: false,
      value: '',
      error: `Please enter a valid ${label} without numbers or special characters`,
    }
  }

  return { ok: true, value: trimmed, error: '' }
}
