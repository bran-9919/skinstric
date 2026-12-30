export default function LoadingDots() {
  return (
    <div className="flex items-center justify-center space-x-4 py-8" aria-hidden="true">
      <div className="h-2 w-2 animate-[bounce_1s_infinite_0ms] rounded-full bg-[#1A1B1C] opacity-30" />
      <div className="h-2 w-2 animate-[bounce_1s_infinite_250ms] rounded-full bg-[#1A1B1C] opacity-30" />
      <div className="h-2 w-2 animate-[bounce_1s_infinite_500ms] rounded-full bg-[#1A1B1C] opacity-30" />
    </div>
  )
}
