import { Link } from 'react-router-dom'
import { FaPlay } from 'react-icons/fa'

function BackButtonVisual() {
  return (
    <>
      <div className="relative flex h-12 w-12 rotate-45 items-center justify-center border border-[#1A1B1C] sm:hidden">
        <span className="-rotate-45 text-xs font-semibold">BACK</span>
      </div>

      <div className="group relative hidden flex-row items-center justify-center sm:flex">
        <div className="hidden h-12 w-12 rotate-45 scale-[0.85] justify-center border border-[#1A1B1C] duration-300 ease group-hover:scale-[0.92] sm:flex" />
        <FaPlay className="absolute bottom-[13px] left-[15px] hidden rotate-180 scale-[0.7] duration-300 ease group-hover:scale-[0.75] sm:block" />
        <span className="ml-6 hidden text-sm font-semibold sm:block">BACK</span>
      </div>
    </>
  )
}

export default function BackButton({ to = '/', onClick }) {
  if (onClick) {
    return (
      <button type="button" aria-label="Back" className="inline-block" onClick={onClick}>
        <BackButtonVisual />
      </button>
    )
  }

  return (
    <Link to={to} aria-label="Back" className="inline-block">
      <BackButtonVisual />
    </Link>
  )
}
