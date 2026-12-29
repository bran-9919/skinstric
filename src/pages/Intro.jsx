import { useEffect, useRef, useState } from 'react'
import BackButton from '../components/BackButton.jsx'
import { validateProfileField } from '../utils/validateProfile.js'

export default function Intro({ profile, onProfileChange }) {
  const [step, setStep] = useState(profile.name ? 'location' : 'name')
  const [draft, setDraft] = useState(profile.name ? profile.location : profile.name)
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  const isNameStep = step === 'name'
  const placeholder = isNameStep ? 'Introduce Yourself' : 'your city name'

  useEffect(() => {
    inputRef.current?.focus()
  }, [step])

  function handleSubmit(event) {
    event.preventDefault()
    const field = isNameStep ? 'name' : 'location'
    const result = validateProfileField(draft, field)

    if (!result.ok) {
      setError(result.error)
      setDraft('')
      return
    }

    setError('')

    if (isNameStep) {
      onProfileChange({ ...profile, name: result.value })
      setDraft(profile.location || '')
      setStep('location')
      return
    }

    onProfileChange({ ...profile, location: result.value })
    setDraft(result.value)
  }

  function handleBack() {
    if (!isNameStep) {
      setError('')
      setDraft(profile.name)
      setStep('name')
    }
  }

  return (
    <div className="relative flex min-h-[90vh] flex-col items-center justify-center bg-white text-center">
      <div className="absolute top-16 left-9 text-left">
        <p className="text-xs font-semibold">TO START ANALYSIS</p>
      </div>

      <div className="relative mb-40 flex h-full w-full flex-col items-center justify-center px-4">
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
      </div>
    </div>
  )
}
