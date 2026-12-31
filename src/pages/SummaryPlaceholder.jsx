import { Navigate } from 'react-router-dom'
import BackButton from '../components/BackButton.jsx'

export default function SummaryPlaceholder({ analysis }) {
  if (!analysis?.demographics) {
    return <Navigate to="/result" replace />
  }

  return (
    <div className="relative flex min-h-[90vh] flex-col items-center justify-center bg-white px-6 text-center">
      <div className="absolute top-10 left-8 text-left">
        <h1 className="text-base font-semibold tracking-tight">A.I. ANALYSIS</h1>
        <p className="mt-1 text-sm leading-[24px] text-gray-500 uppercase">
          Predicted race, age, and gender
        </p>
      </div>
      <p className="max-w-md text-base text-gray-600">
        Demographic results are saved. The race, age, and gender summary will be added on Day 6.
      </p>
      <div className="absolute bottom-8 flex w-full justify-between px-13 md:px-9">
        <BackButton to="/select" />
      </div>
    </div>
  )
}
