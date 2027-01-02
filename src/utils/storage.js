const PHASE_ONE_KEY = 'skinstric-phase-one'
const PHASE_TWO_KEY = 'skinstric-phase-two'

export function loadPhaseOneState() {
  try {
    const raw = localStorage.getItem(PHASE_ONE_KEY)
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
    PHASE_ONE_KEY,
    JSON.stringify({
      name: state.name || '',
      location: state.location || '',
      submitted: Boolean(state.submitted),
      response: state.response ?? null,
    }),
  )
}

export function loadPhaseTwoState() {
  try {
    const raw = localStorage.getItem(PHASE_TWO_KEY)
    if (!raw) {
      return { preview: '', demographics: null, response: null, selections: null }
    }

    const parsed = JSON.parse(raw)
    return {
      preview: typeof parsed.preview === 'string' ? parsed.preview : '',
      demographics: parsed.demographics ?? null,
      response: parsed.response ?? null,
      selections: parsed.selections ?? null,
    }
  } catch {
    return { preview: '', demographics: null, response: null, selections: null }
  }
}

export function savePhaseTwoState(state) {
  try {
    localStorage.setItem(
      PHASE_TWO_KEY,
      JSON.stringify({
        preview: state.preview || '',
        demographics: state.demographics ?? null,
        response: state.response ?? null,
        selections: state.selections ?? null,
      }),
    )
  } catch {
    localStorage.setItem(
      PHASE_TWO_KEY,
      JSON.stringify({
        preview: '',
        demographics: state.demographics ?? null,
        response: state.response ?? null,
        selections: state.selections ?? null,
      }),
    )
  }
}
