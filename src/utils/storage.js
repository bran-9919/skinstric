const STORAGE_KEY = 'skinstric-phase-one'

export function loadPhaseOneState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { name: '', location: '', submitted: false, response: null }
    }

    const parsed = JSON.parse(raw)
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      location: typeof parsed.location === 'string' ? parsed.location : '',
      submitted: Boolean(parsed.submitted),
      response: parsed.response ?? null,
    }
  } catch {
    return { name: '', location: '', submitted: false, response: null }
  }
}

export function savePhaseOneState(state) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      name: state.name || '',
      location: state.location || '',
      submitted: Boolean(state.submitted),
      response: state.response ?? null,
    }),
  )
}
