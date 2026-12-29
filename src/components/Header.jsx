import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="relative z-[1000] mb-3 flex h-[64px] w-full flex-row justify-between py-3">
      <div className="flex scale-75 flex-row items-center justify-center pt-1">
        <Link
          to="/"
          className="z-1000 mr-2 inline-flex h-9 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold leading-[16px] text-[#1A1B1C]"
        >
          SKINSTRIC
        </Link>
        <span
          aria-hidden="true"
          className="inline-block h-[17px] w-[4px] border-y border-l border-[#1A1B1C]"
        />
        <p className="ml-1.5 mr-1.5 text-sm font-semibold text-[#1a1b1c83]">INTRO</p>
        <span
          aria-hidden="true"
          className="inline-block h-[17px] w-[4px] border-y border-r border-[#1A1B1C]"
        />
      </div>
      <button
        type="button"
        className="mx-4 inline-flex h-9 scale-[0.8] items-center justify-center gap-2 bg-[#1A1B1C] px-4 py-2 text-[10px] font-semibold leading-[16px] text-[#FCFCFC] shadow"
      >
        ENTER CODE
      </button>
    </header>
  )
}
