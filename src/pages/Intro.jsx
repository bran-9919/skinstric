import BackButton from '../components/BackButton.jsx'

export default function Intro() {
  return (
    <div className="relative flex min-h-[90vh] flex-col items-center justify-center bg-white text-center">
      <div className="absolute top-16 left-9 text-left">
        <p className="text-xs font-semibold">TO START ANALYSIS</p>
      </div>

      <div className="relative mb-40 flex h-full w-full flex-col items-center justify-center">
        <p className="relative z-10 mb-1 text-sm tracking-wider text-gray-400 uppercase">
          CLICK TO TYPE
        </p>
        <p className="relative z-10 whitespace-nowrap border-b border-black px-2 pt-1 text-center text-[42px] leading-[64px] font-normal tracking-[-0.07em] text-[#1A1B1C] sm:text-6xl">
          Introduce Yourself
        </p>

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
        <BackButton to="/" />
      </div>
    </div>
  )
}
