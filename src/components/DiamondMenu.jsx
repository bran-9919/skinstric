import { useState } from 'react'
import { Link } from 'react-router-dom'

const TILE =
  'flex h-[108px] w-[108px] rotate-45 items-center justify-center -m-3 text-center text-[11px] font-semibold uppercase leading-[16px] tracking-tight transition-transform duration-300 sm:h-[130px] sm:w-[130px] sm:text-xs md:h-[153.88px] md:w-[153.88px] md:-m-5 md:text-sm md:leading-[24px]'

export default function DiamondMenu() {
  const [hovered, setHovered] = useState(null)

  const outlineSize =
    hovered === 'weather'
      ? 'h-[min(762px,92vw)] w-[min(762px,92vw)] opacity-100'
      : hovered === 'cosmetic' || hovered === 'skin'
        ? 'h-[min(682px,86vw)] w-[min(682px,86vw)] opacity-100'
        : hovered === 'demographics'
          ? 'h-[min(602px,80vw)] w-[min(602px,80vw)] opacity-100'
          : 'h-[400px] w-[400px] opacity-0'

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          aria-hidden="true"
          className={`absolute rotate-45 border border-dotted border-[#A0A4AB] transition-all duration-300 ${outlineSize}`}
        />
      </div>

      <div className="relative z-10 grid grid-cols-3 grid-rows-3">
        <div className="col-start-2 flex items-center justify-center">
          <Link to="/summary" aria-label="Demographics">
            <button
              type="button"
              className={`${TILE} cursor-pointer bg-gray-200 hover:scale-[1.05] hover:bg-gray-300`}
              onMouseEnter={() => setHovered('demographics')}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered('demographics')}
              onBlur={() => setHovered(null)}
            >
              <span className="-rotate-45">Demographics</span>
            </button>
          </Link>
        </div>

        <div className="col-start-1 row-start-2 flex items-center justify-center">
          <button
            type="button"
            disabled
            className={`${TILE} cursor-not-allowed bg-gray-100 hover:bg-gray-300`}
            onMouseEnter={() => setHovered('cosmetic')}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="-rotate-45">
              Cosmetic
              <br />
              Concerns
            </span>
          </button>
        </div>

        <div className="col-start-3 row-start-2 flex items-center justify-center">
          <button
            type="button"
            disabled
            className={`${TILE} cursor-not-allowed bg-gray-100 hover:bg-gray-300`}
            onMouseEnter={() => setHovered('skin')}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="-rotate-45">
              Skin Type
              <br />
              Details
            </span>
          </button>
        </div>

        <div className="col-start-2 row-start-3 flex items-center justify-center">
          <button
            type="button"
            disabled
            className={`${TILE} cursor-not-allowed bg-gray-100 hover:bg-gray-300`}
            onMouseEnter={() => setHovered('weather')}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="-rotate-45">Weather</span>
          </button>
        </div>
      </div>
    </div>
  )
}
