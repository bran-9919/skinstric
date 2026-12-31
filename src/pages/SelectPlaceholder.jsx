import BackButton from '../components/BackButton.jsx'

export default function SelectPlaceholder({ analysis }) {
  const hasData = Boolean(analysis?.demographics)

  return (
    <div className="relative flex min-h-[90vh] flex-col items-center justify-center bg-white px-6 text-center">
      <div className="absolute top-10 left-8 text-left">
        <h1 className="text-base font-semibold tracking-tight">A.I. ANALYSIS</h1>
        <p className="mt-1 text-sm leading-[24px] text-gray-500 uppercase">
          A.I. has estimated the following.
          <br />
          Fix estimated information if needed.
        </p>
      </div>
      <p className="max-w-md text-base text-gray-600">
        {hasData
          ? 'Demographic results are saved. The analysis menu will be added on Day 5.'
          : 'No analysis data found. Please upload an image first.'}
      </p>
      <div className="absolute bottom-8 flex w-full justify-between px-13 md:px-9">
        <BackButton to="/result" />
      </div>
    </div>
  )
}
