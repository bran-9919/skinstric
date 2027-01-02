import { Navigate } from 'react-router-dom'
import BackButton from '../components/BackButton.jsx'
import DiamondMenu from '../components/DiamondMenu.jsx'
import SummaryButton from '../components/SummaryButton.jsx'

export default function Select({ profile, analysis }) {
  if (!analysis?.demographics) {
    return <Navigate to={profile?.submitted ? '/result' : '/testing'} replace />
  }

  return (
    <div className="relative bg-white">
      <div className="absolute top-10 left-8 mt-5 text-left">
        <h1 className="text-base font-semibold leading-[24px] tracking-tight">A.I. ANALYSIS</h1>
        <p className="mt-1 text-sm leading-[24px] text-gray-500 uppercase">
          A.I. has estimated the following.
          <br />
          Fix estimated information if needed.
        </p>
      </div>

      <div className="flex h-[78.3vh] flex-col items-center justify-center bg-white">
        <DiamondMenu />
      </div>

      <div className="sticky bottom-40 bg-white pt-4 pb-8 md:static md:pt-12">
        <div className="mx-auto flex max-w-full justify-between px-13 md:px-9">
          <BackButton to="/result" />
          <SummaryButton to="/summary" />
        </div>
      </div>
    </div>
  )
}
