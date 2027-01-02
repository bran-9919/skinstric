import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate } from 'react-router-dom'
import BackButton from '../components/BackButton.jsx'
import ConfidenceRing from '../components/ConfidenceRing.jsx'
import HomeButton from '../components/HomeButton.jsx'
import {
  categoryScores,
  defaultSelections,
  formatLabel,
  formatScore,
  sortedOptions,
} from '../utils/demographics.js'

const CATEGORIES = [
  { id: 'race', label: 'RACE' },
  { id: 'age', label: 'AGE' },
  { id: 'gender', label: 'SEX' },
]

export default function Summary({ profile, analysis, onAnalysisChange }) {
  const demographics = analysis?.demographics
  const analysisRef = useRef(analysis)
  const [activeCategory, setActiveCategory] = useState('race')
  const [selections, setSelections] = useState(() => {
    if (analysis?.selections?.race && analysis?.selections?.age && analysis?.selections?.gender) {
      return analysis.selections
    }
    return defaultSelections(demographics)
  })

  useEffect(() => {
    analysisRef.current = analysis
  }, [analysis])

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflowY = 'auto'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  useEffect(() => {
    if (!demographics) return
    onAnalysisChange({
      ...analysisRef.current,
      selections,
    })
  }, [selections, demographics, onAnalysisChange])

  const options = useMemo(
    () => sortedOptions(categoryScores(demographics, activeCategory)),
    [demographics, activeCategory],
  )

  if (!demographics) {
    return <Navigate to={profile?.submitted ? '/result' : '/testing'} replace />
  }

  const selectedName = selections[activeCategory]
  const selectedScore =
    options.find((option) => option.name === selectedName)?.score ?? 0
  const centerTitle =
    activeCategory === 'age'
      ? `${formatLabel(activeCategory, selectedName)} y.o.`
      : formatLabel(activeCategory, selectedName)

  function selectOption(name) {
    setSelections((current) => ({
      ...current,
      [activeCategory]: name,
    }))
  }

  return (
    <div className="flex min-h-[90vh] flex-col bg-white px-4 pb-8 md:px-8">
      <div className="mb-6 mt-4 text-left md:mb-8">
        <h2 className="mb-1 text-base font-semibold leading-[24px]">A.I. ANALYSIS</h2>
        <h1 className="text-4xl font-normal leading-none tracking-tighter md:text-[72px]">
          DEMOGRAPHICS
        </h1>
        <p className="mt-2 text-sm leading-[24px]">PREDICTED RACE & AGE</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_7.4fr_3.2fr]">
        <div className="flex flex-col gap-3">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                aria-label={`${category.label} category`}
                className={`flex min-h-[72px] flex-col justify-between border-t p-3 text-left ${
                  active ? 'bg-[#1A1B1C] text-white' : 'bg-[#F3F3F4] text-[#1A1B1C]'
                }`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className="text-base font-semibold">
                  {formatLabel(category.id, selections[category.id])}
                </span>
                <span className="text-base font-semibold">{category.label}</span>
              </button>
            )
          })}
        </div>

        <div className="relative flex min-h-[320px] flex-col items-center justify-center bg-gray-100 p-4 md:min-h-[52vh]">
          <p className="mb-4 text-3xl md:absolute md:top-4 md:left-6 md:mb-0 md:text-[40px]">
            {centerTitle}
          </p>
          <ConfidenceRing value={selectedScore} />
        </div>

        <div className="bg-gray-100 py-4">
          <div className="mb-2 flex items-start justify-between gap-3 px-4">
            <h3 className="shrink-0 text-base font-medium tracking-tight">
              {activeCategory === 'gender' ? 'SEX' : activeCategory.toUpperCase()}
            </h3>
            <h3 className="text-right text-base font-medium tracking-tight">A.I. CONFIDENCE</h3>
          </div>
          <div>
            {options.map((option) => {
              const selected = option.name === selectedName
              return (
                <button
                  key={option.name}
                  type="button"
                  className={`flex min-h-12 w-full items-center justify-between gap-3 px-4 py-2 text-left ${
                    selected ? 'bg-[#1A1B1C] text-white' : 'hover:bg-[#E1E1E2]'
                  }`}
                  onClick={() => selectOption(option.name)}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`inline-block h-2.5 w-2.5 shrink-0 rotate-45 border ${
                        selected ? 'border-white bg-white' : 'border-[#1A1B1C]'
                      }`}
                    />
                    <span className="break-words">{formatLabel(activeCategory, option.name)}</span>
                  </span>
                  <span className="shrink-0">{formatScore(option.score)}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-sm text-[#A0A4AB]">
        If A.I. estimate is wrong, select the correct one.
      </p>

      <div className="mt-6 flex justify-between">
        <BackButton to="/select" />
        <HomeButton to="/" />
      </div>
    </div>
  )
}
