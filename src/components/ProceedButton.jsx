import { Link } from 'react-router-dom'
import { FaPlay } from 'react-icons/fa'

export default function ProceedButton({ to = '/result', disabled = false }) {
  const content = (
    <>
      <div className="flex h-12 w-12 rotate-45 items-center justify-center border border-[#1A1B1C] sm:hidden">
        <span className="-rotate-45 text-xs font-semibold">PROCEED</span>
      </div>

      <div className="group relative hidden flex-row items-center justify-center sm:flex">
        <span className="mr-5 hidden text-sm font-semibold sm:block">PROCEED</span>
        <div className="hidden h-12 w-12 rotate-45 scale-[0.85] justify-center border border-[#1A1B1C] duration-300 ease group-hover:scale-[0.92] sm:flex" />
        <FaPlay className="absolute right-[15px] bottom-[13px] hidden scale-[0.7] duration-300 ease group-hover:scale-[0.75] sm:block" />
      </div>
    </>
  )

  if (disabled) {
    return (
      <span aria-disabled="true" className="inline-block opacity-40">
        {content}
      </span>
    )
  }

  return (
    <Link to={to} aria-label="Proceed" className="inline-block">
      {content}
    </Link>
  )
}
