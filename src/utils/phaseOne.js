const PHASE_ONE_URL =
  'https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne'

export async function submitPhaseOne({ name, location }) {
  const response = await fetch(PHASE_ONE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, location }),
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  const succeeded =
    response.ok &&
    data &&
    (data.success === true || typeof data.SUCCUSS === 'string' || typeof data.message === 'string')

  if (!succeeded) {
    throw new Error('Phase 1 submission failed')
  }

  return data
}
