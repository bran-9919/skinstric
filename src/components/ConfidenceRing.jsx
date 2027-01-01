export default function ConfidenceRing({ value }) {
  const percent = Math.max(0, Math.min(100, Number(value) * 100))
  const radius = 46
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percent / 100) * circumference

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px]">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#D9D9D9" strokeWidth="2.2" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#1A1B1C"
          strokeWidth="2.2"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="butt"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-3xl font-normal text-[#1A1B1C] md:text-[40px]">
          {percent.toFixed(2)}
          <span className="text-xl md:text-2xl">%</span>
        </p>
      </div>
    </div>
  )
}
