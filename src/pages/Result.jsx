import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { HiOutlineCamera, HiOutlinePhotograph } from 'react-icons/hi'
import BackButton from '../components/BackButton.jsx'
import LoadingDots from '../components/LoadingDots.jsx'
import UploadDiamonds from '../components/UploadDiamonds.jsx'
import {
  readFileAsDataUrl,
  stripBase64Prefix,
  submitPhaseTwo,
  validateImageFile,
} from '../utils/phaseTwo.js'

export default function Result({ profile, analysis, onAnalysisChange }) {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const previewUrlRef = useRef('')
  const [preview, setPreview] = useState(analysis.preview || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [cameraNote, setCameraNote] = useState('')

  useEffect(() => {
    return () => {
      if (previewUrlRef.current.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrlRef.current)
      }
    }
  }, [])

  if (!profile?.submitted) {
    return <Navigate to="/testing" replace />
  }

  function showPreview(nextPreview) {
    if (previewUrlRef.current.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrlRef.current)
    }
    previewUrlRef.current = nextPreview
    setPreview(nextPreview)
  }

  async function analyzeFile(file) {
    setError('')
    setCameraNote('')
    showPreview(URL.createObjectURL(file))
    setLoading(true)

    try {
      const dataUrl = await readFileAsDataUrl(file)
      showPreview(dataUrl)
      const response = await submitPhaseTwo(stripBase64Prefix(dataUrl))
      onAnalysisChange({
        preview: dataUrl,
        demographics: response.data,
        response,
        selections: null,
      })
      navigate('/select')
    } catch (submitError) {
      const timedOut = submitError?.message === 'Phase 2 submission timed out'
      setError(
        timedOut
          ? 'The analysis timed out. Please try again.'
          : 'There was a problem analyzing your image. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    const validationError = validateImageFile(file)
    if (validationError) {
      setError(validationError)
      return
    }
    analyzeFile(file)
  }

  return (
    <div className="relative flex min-h-[92vh] flex-col justify-center bg-white md:pt-[64px]">
      <div className="absolute top-2 left-9 text-left md:left-8">
        <p className="text-xs font-semibold md:text-sm">TO START ANALYSIS</p>
      </div>

      <div className="absolute top-2 right-7 md:right-8">
        <h1 className="mb-1 text-xs font-normal md:text-sm">Preview</h1>
        <div className="h-24 w-24 overflow-hidden border border-gray-300 md:h-32 md:w-32">
          {preview ? (
            <img src={preview} alt="Selected preview" className="h-full w-full object-cover" />
          ) : null}
        </div>
      </div>

      {loading ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/80">
          <div className="relative flex h-[220px] w-[220px] items-center justify-center md:h-[340px] md:w-[340px] xl:h-[482px] xl:w-[482px]">
            <UploadDiamonds />
            <div className="relative z-10 bg-white px-4 text-center">
              <p className="text-base font-semibold tracking-tight">PREPARING YOUR ANALYSIS...</p>
              <LoadingDots />
            </div>
          </div>
        </div>
      ) : (
        <div className="relative mb-0 flex flex-1 flex-col items-center pt-24 pb-20 md:mb-30 md:flex-row md:pt-0 md:pb-0 md:space-y-0 xl:justify-center">
          <div className="relative flex h-[220px] w-[220px] flex-col items-center justify-center md:h-[340px] md:w-[340px] xl:h-[482px] xl:w-[482px]">
            <UploadDiamonds />
            <button
              type="button"
              aria-label="Allow A.I. to scan your face"
              className="relative z-10 flex h-[100px] w-[100px] items-center justify-center rounded-full border-2 border-[#1A1B1C] bg-white duration-700 ease-in-out hover:scale-105 md:h-[112px] md:w-[112px] xl:h-[136px] xl:w-[136px]"
              onClick={() => {
                setError('')
                setCameraNote('Camera capture will be added in Phase 3.')
              }}
            >
              <HiOutlineCamera className="h-12 w-12 text-[#1A1B1C] md:h-14 md:w-14 xl:h-16 xl:w-16" />
            </button>
            <p className="absolute bottom-2 z-10 text-center text-xs leading-[24px] font-normal md:top-[28%] md:left-[70%] md:bottom-auto md:whitespace-nowrap md:text-left md:text-sm xl:top-[31%] xl:right-[-12px] xl:left-auto">
              ALLOW A.I.
              <br />
              TO SCAN YOUR FACE
            </p>
          </div>

          <div className="relative mt-2 flex h-[220px] w-[220px] flex-col items-center justify-center md:mt-0 md:h-[340px] md:w-[340px] xl:h-[482px] xl:w-[482px]">
            <UploadDiamonds />
            <button
              type="button"
              aria-label="Allow A.I. access gallery"
              className="relative z-10 flex h-[100px] w-[100px] items-center justify-center rounded-full border-2 border-[#1A1B1C] bg-white duration-700 ease-in-out hover:scale-105 md:h-[112px] md:w-[112px] xl:h-[136px] xl:w-[136px]"
              onClick={() => fileInputRef.current?.click()}
            >
              <HiOutlinePhotograph className="h-12 w-12 text-[#1A1B1C] md:h-14 md:w-14 xl:h-16 xl:w-16" />
            </button>
            <p className="absolute bottom-2 z-10 text-center text-[12px] leading-[24px] font-normal md:top-[74%] md:left-[2%] md:bottom-auto md:text-right md:text-[14px] xl:top-[70%] xl:left-[17px]">
              ALLOW A.I.
              <br />
              ACCESS GALLERY
            </p>
          </div>
        </div>
      )}

      {error ? (
        <p
          className="absolute bottom-24 left-0 z-30 w-full px-6 text-center text-sm text-red-500 md:bottom-16"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      {cameraNote ? (
        <p className="absolute bottom-24 left-0 z-30 w-full px-6 text-center text-sm text-gray-500 md:bottom-16">
          {cameraNote}
        </p>
      ) : null}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="absolute bottom-8 flex w-full justify-between px-13 md:px-9">
        <BackButton to="/testing" />
      </div>
    </div>
  )
}
