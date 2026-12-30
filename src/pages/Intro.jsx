import { useEffect, useRef, useState } from 'react'
import BackButton from '../components/BackButton.jsx'
import LoadingDots from '../components/LoadingDots.jsx'
import ProceedButton from '../components/ProceedButton.jsx'
import { submitPhaseOne } from '../utils/phaseOne.js'
import { validateProfileField } from '../utils/validateProfile.js'

export default function Intro({ profile, onProfileChange }) {
  const [step, setStep] = useState(() => {
    if (profile.submitted && profile.name && profile.location) return 'success'
    if (profile.name) return 'location'
    return 'name'
  })
  const [draft, setDraft] = useState(() => {
    if (profile.submitted && profile.location) return profile.location
    if (profile.name) return profile.location || ''
    return profile.name || ''
  })
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  const isNameStep = step === 'name'
  const isLocationStep = step === 'location'
  const isLoading = step === 'loading'
  const isSuccess = step === 'success'
  const placeholder = isNameStep ? 'Introduce Yourself' : 'your city name'

  useEffect(() => {
    if (isNameStep || isLocationStep) {
      inputRef.current?.focus()
    }
  }, [isNameStep, isLocationStep, step])

  async function submitLocation(location) {
    setError('')
    setStep('loading')
    onProfileChange({
      ...profile,
      location,
      submitted: false,
    })

    try {
      const response = await submitPhaseOne({
        name: profile.name,
        location,
      })
      onProfileChange({
        name: profile.name,
        location,
        submitted: true,
        response,
      })
      setDraft(location)
      setStep('success')
    } catch {
      onProfileChange({
        ...profile,
        location,
        submitted: false,
        response: null,
      })
      setDraft(location)
      setError('There was a problem with your submission. Please try again.')
      setStep('location')
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (isLoading || isSuccess) return

    const field = isNameStep ? 'name' : 'location'
    const result = validateProfileField(draft, field)

    if (!result.ok) {
      setError(result.error)
      setDraft('')
      return
    }

    setError('')

    if (isNameStep) {
      onProfileChange({
        ...profile,
        name: result.value,
        submitted: false,
      })
      setDraft(profile.location || '')
      setStep('location')
      return
    }

    submitLocation(result.value)
  }

  function handleBack() {
    if (isLocationStep || isLoading) {
      setError('')
      setDraft(profile.name)
      setStep('name')
      return
    }

    if (isSuccess) {
      setError('')
      setDraft(profile.location)
      setStep('location')
    }
  }

  return (
    <div className="relative flex min-h-[90vh] flex-col items-center justify-center bg-white text-center">
      <div className="absolute top-16 left-9 text-left">
        <p className="text-xs font-semibold">TO START ANALYSIS</p>
      </div>

      <div className="relative mb-40 flex h-full w-full flex-col items-center justify-center px-4">
        {isLoading ? (
          <div className="relative z-10">
            <p className="mb-2 text-lg text-gray-500">Processing submission</p>
            <LoadingDots />
          </div>
        ) : null}

        {isSuccess ? (
          <div className="relative z-10 flex flex-col items-center gap-4">
            <p className="text-2xl font-normal tracking-wide text-[#1A1B1C]">Thank you!</p>
            <p className="text-lg text-gray-600">Proceed for the next step</p>
          </div>
        ) : null}

        {isNameStep || isLocationStep ? (
          <>
            <p className="relative z-10 mb-1 text-sm tracking-wider text-gray-400 uppercase">
              CLICK TO TYPE
            </p>

            {error ? (
              <p className="relative z-10 mb-2 max-w-[90vw] text-sm text-red-500" role="alert">
                {error}
              </p>
            ) : null}

            <form className="relative z-10" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                name={isNameStep ? 'name' : 'location'}
                className={`appearance-none border-b border-black bg-transparent pt-1 text-center text-5xl leading-[64px] font-normal tracking-[-0.07em] text-[#1A1B1C] placeholder:text-[#1A1B1C]/45 focus:outline-none sm:text-6xl ${
                  isNameStep
                    ? 'w-[min(372px,calc(100vw-32px))] sm:w-[432px]'
                    : 'w-[min(400px,calc(100vw-32px))] sm:w-[460px]'
                }`}
                placeholder={placeholder}
                type="text"
                autoComplete="off"
                autoFocus
                value={draft}
                onChange={(event) => {
                  setDraft(event.target.value)
                  if (error) setError('')
                }}
              />
              <button type="submit" className="sr-only">
                Submit
              </button>
            </form>
          </>
        ) : null}

        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45"
        >
          <div className="animate-spin-slow h-[480px] w-[480px] border border-dotted border-[#c8c8c8] md:h-[762px] md:w-[762px]" />
        </div>
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45"
        >
          <div className="animate-spin-slower h-[400px] w-[400px] border border-dotted border-[#b0b0b0] md:h-[682px] md:w-[682px]" />
        </div>
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45"
        >
          <div className="animate-spin-slowest h-[320px] w-[320px] border border-dotted border-[#9a9a9a] md:h-[602px] md:w-[602px]" />
        </div>
      </div>

      <div className="absolute bottom-38.5 flex w-full justify-between px-13 md:bottom-8 md:px-9">
        {isNameStep ? <BackButton to="/" /> : <BackButton onClick={handleBack} />}
        {isSuccess ? <ProceedButton to="/result" /> : null}
      </div>
    </div>
  )
}
