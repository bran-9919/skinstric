import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaPlay } from 'react-icons/fa'
import gsap from 'gsap'

export default function Landing() {
  const headingRef = useRef(null)
  const firstLineRef = useRef(null)
  const secondLineRef = useRef(null)
  const leftSectionRef = useRef(null)
  const rightSectionRef = useRef(null)
  const discoverButtonRef = useRef(null)
  const takeTestButtonRef = useRef(null)

  useEffect(() => {
    const heading = headingRef.current
    const firstLine = firstLineRef.current
    const secondLine = secondLineRef.current
    const leftSection = leftSectionRef.current
    const rightSection = rightSectionRef.current
    const discoverButton = discoverButtonRef.current
    const takeTestButton = takeTestButtonRef.current

    if (!heading) return undefined

    const onTakeEnter = () => {
      if (!leftSection) return
      gsap.to(leftSection, { opacity: 0, duration: 0.4, ease: 'power2.inOut' })
      gsap.to(heading, { x: '-20rem', duration: 0.7, ease: 'power2.inOut', delay: 0.1 })
      if (secondLine) {
        gsap.to(secondLine, { x: '-6rem', duration: 0.7, ease: 'power2.inOut', delay: 0.1 })
      }
    }

    const onTakeLeave = () => {
      if (!leftSection) return
      gsap.to(leftSection, { opacity: 1, duration: 0.4, ease: 'power2.inOut' })
      gsap.to(heading, { x: 0, duration: 0.7, ease: 'power2.inOut', delay: 0.1 })
      if (secondLine) {
        gsap.to(secondLine, { x: 0, duration: 0.7, ease: 'power2.inOut', delay: 0.01 })
      }
    }

    const onDiscoverEnter = () => {
      if (!rightSection) return
      gsap.to(rightSection, { opacity: 0, duration: 0.3, ease: 'power2.inOut' })
      gsap.to(heading, { x: '20rem', duration: 0.7, ease: 'power2.inOut', delay: 0.1 })
      if (secondLine) {
        gsap.to(secondLine, { x: '6rem', duration: 0.7, ease: 'power2.inOut', delay: 0.01 })
      }
    }

    const onDiscoverLeave = () => {
      if (!rightSection) return
      gsap.to(rightSection, { opacity: 1, duration: 0.3, ease: 'power2.inOut' })
      gsap.to(heading, { x: 0, duration: 0.7, ease: 'power2.inOut', delay: 0.01 })
      if (secondLine) {
        gsap.to(secondLine, { x: 0, duration: 0.7, ease: 'power2.inOut', delay: 0.01 })
      }
    }

    takeTestButton?.addEventListener('mouseenter', onTakeEnter)
    takeTestButton?.addEventListener('mouseleave', onTakeLeave)
    discoverButton?.addEventListener('mouseenter', onDiscoverEnter)
    discoverButton?.addEventListener('mouseleave', onDiscoverLeave)

    return () => {
      takeTestButton?.removeEventListener('mouseenter', onTakeEnter)
      takeTestButton?.removeEventListener('mouseleave', onTakeLeave)
      discoverButton?.removeEventListener('mouseenter', onDiscoverEnter)
      discoverButton?.removeEventListener('mouseleave', onDiscoverLeave)
      gsap.set([heading, firstLine, secondLine, leftSection, rightSection].filter(Boolean), {
        clearProps: 'all',
      })
    }
  }, [])

  return (
    <div className="max-sm:origin-center max-sm:scale-[0.75] max-sm:p-6">
      <div className="flex h-[71dvh] flex-col items-center justify-center md:fixed md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
        <div className="absolute inset-0 flex items-center justify-center lg:hidden">
          <div className="absolute top-1/2 left-1/2 h-[350px] w-[350px] -translate-x-[52%] -translate-y-1/2 rotate-45 border border-dotted border-[#A0A4AB]" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center lg:hidden">
          <div className="absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-[52%] -translate-y-1/2 rotate-45 border border-dotted border-[#A0A4AB]" />
        </div>

        <div id="main-heading" ref={headingRef} className="relative z-10 text-center">
          <h1 className="text-[60px] leading-none font-normal tracking-tighter text-[#1A1B1C] lg:text-[100px]">
            <span ref={firstLineRef}>Sophisticated</span>
            <br />
            <span ref={secondLineRef} className="block text-[#1A1B1C]">
              skincare
            </span>
          </h1>
        </div>

        <p className="z-10 mt-4 block w-[30ch] text-center text-[16px] font-semibold text-[#1a1b1c83] lg:hidden">
          Skinstric developed an A.I. that creates a highly-personalized routine
          tailored to what your skin needs.
        </p>

        <div className="z-10 mt-4 lg:hidden">
          <Link to="/testing">
            <button
              type="button"
              className="relative flex items-center gap-4 duration-300 hover:scale-105"
            >
              <span className="cursor-pointer text-[12px] font-bold">ENTER EXPERIENCE</span>
              <div className="h-[24px] w-[24px] rotate-45 cursor-pointer border border-solid border-black" />
              <FaPlay className="absolute left-[129px] scale-[0.5] text-black duration-300 hover:scale-60" />
            </button>
          </Link>
        </div>

        <div className="fixed bottom-[calc(-7vh)] left-[calc(-20vw)] hidden space-y-3 text-sm font-normal text-[#1A1B1C] uppercase lg:block xl:left-[calc(-27vw)] 2xl:left-[calc(-31vw)] [@media(width>=1920px)]:left-[calc(-33vw)]">
          <p>
            Skinstric developed an A.I. that creates a
            <br />
            highly-personalized routine tailored to
            <br />
            what your skin needs.
          </p>
        </div>

        <div
          id="left-section"
          ref={leftSectionRef}
          className="fixed top-1/2 left-[calc(-53vw)] hidden h-[500px] w-[500px] -translate-y-1/2 opacity-100 transition-opacity duration-500 ease-in-out lg:block xl:left-[calc(-50vw)]"
        >
          <div className="relative h-full w-full">
            <div className="fixed inset-0 h-full w-full rotate-45 border border-dotted border-[#A0A4AB]" />
            <button
              id="discover-button"
              ref={discoverButtonRef}
              type="button"
              className="group absolute top-1/2 right-0 inline-flex h-9 translate-x-1/5 -translate-y-1/2 cursor-pointer items-center justify-center gap-4 rounded-md px-3 py-1 text-sm font-normal whitespace-nowrap text-[#1A1B1C] xl:translate-x-1/6 [@media(width>=1920px)]:translate-x-1/20"
            >
              <div className="h-[30px] w-[30px] rotate-45 cursor-pointer border border-solid border-black duration-300 group-hover:scale-110" />
              <FaPlay className="absolute top-[8px] left-[18px] rotate-180 scale-[0.7] duration-300 group-hover:scale-105" />
              <span>DISCOVER A.I.</span>
            </button>
          </div>
        </div>

        <div
          id="right-section"
          ref={rightSectionRef}
          className="fixed top-1/2 right-[calc(-53vw)] hidden h-[500px] w-[500px] -translate-y-1/2 opacity-100 transition-opacity duration-500 ease-in-out lg:block xl:right-[calc(-50vw)]"
        >
          <div className="relative h-full w-full">
            <div className="absolute inset-0 h-full w-full rotate-45 border border-dotted border-[#A0A4AB]" />
            <Link to="/testing">
              <button
                id="take-test-button"
                ref={takeTestButtonRef}
                type="button"
                className="group absolute top-1/2 left-0 inline-flex h-9 -translate-x-1/5 -translate-y-1/2 cursor-pointer items-center justify-center gap-4 rounded-md px-3 py-1 text-sm font-normal whitespace-nowrap text-[#1A1B1C] xl:-translate-x-1/6 [@media(width>=1920px)]:-translate-x-1/20"
              >
                TAKE TEST
                <div className="h-[30px] w-[30px] rotate-45 border border-solid border-black duration-300 group-hover:scale-110" />
                <FaPlay className="absolute top-[9px] left-[107px] scale-[0.7] cursor-pointer duration-300 group-hover:scale-105" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
