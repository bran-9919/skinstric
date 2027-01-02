const PHASE_TWO_URL =
  'https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo'
const PHASE_TWO_TIMEOUT_MS = 15000

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024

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

export function validateImageFile(file) {
  if (!file) {
    return 'Please choose an image file. Please try again.'
  }
  if (!file.type.startsWith('image/')) {
    return 'Please choose an image file. Please try again.'
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return 'Please choose an image smaller than 8 MB. Please try again.'
  }
  return ''
}

export async function submitPhaseTwo(imageBase64) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), PHASE_TWO_TIMEOUT_MS)

  try {
    const response = await fetch(PHASE_TWO_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ image: imageBase64 }),
      signal: controller.signal,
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
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new Error('Phase 2 submission timed out')
    }
    throw error
  } finally {
    clearTimeout(timeoutId)
  }
}
