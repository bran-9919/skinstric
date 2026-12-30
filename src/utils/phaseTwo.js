const PHASE_TWO_URL =
  'https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo'

export function stripBase64Prefix(dataUrl) {
  const commaIndex = dataUrl.indexOf(',')
  return commaIndex >= 0 ? dataUrl.slice(commaIndex + 1) : dataUrl
}

export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Could not read the selected image'))
    reader.readAsDataURL(file)
  })
}

export async function submitPhaseTwo(imageBase64) {
  const response = await fetch(PHASE_TWO_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ image: imageBase64 }),
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok || !data?.success || !data?.data) {
    throw new Error('Phase 2 submission failed')
  }

  return data
}
