export default function UploadDiamonds() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45"
      >
        <div className="animate-spin-slow h-[210px] w-[210px] border border-dotted border-[#c8c8c8] md:h-[340px] md:w-[340px] xl:h-[482px] xl:w-[482px]" />
      </div>
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45"
      >
        <div className="animate-spin-slower h-[180px] w-[180px] border border-dotted border-[#b0b0b0] md:h-[312px] md:w-[312px] xl:h-[444px] xl:w-[444px]" />
      </div>
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45"
      >
        <div className="animate-spin-slowest h-[150px] w-[150px] border border-dotted border-[#9a9a9a] md:h-[284px] md:w-[284px] xl:h-[405px] xl:w-[405px]" />
      </div>
    </>
  )
}
