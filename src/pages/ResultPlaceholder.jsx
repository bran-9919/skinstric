import BackButton from '../components/BackButton.jsx'

export default function ResultPlaceholder() {
  return (
    <div className="relative flex min-h-[90vh] flex-col items-center justify-center bg-white px-6 text-center">
      <div className="absolute top-16 left-9 text-left">
        <p className="text-xs font-semibold">TO START ANALYSIS</p>
      </div>
      <h1 className="text-3xl font-normal tracking-tight text-[#1A1B1C] sm:text-4xl">
        Image upload
      </h1>
      <p className="mt-3 max-w-md text-base text-gray-500">
        Phase 2 image upload will be added on Day 4.
      </p>
      <div className="absolute bottom-38.5 flex w-full justify-between px-13 md:bottom-8 md:px-9">
        <BackButton to="/testing" />
      </div>
    </div>
  )
}
