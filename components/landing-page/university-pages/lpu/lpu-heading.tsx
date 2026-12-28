/** lpuonline.com heading: light text with an orange underline, then bold text */
export function LpuHeading({ light, bold, className = "" }: { light?: string; bold: string; className?: string }) {
  return (
    <h2 className={`text-[25px] leading-[1.3] tracking-tight text-[#444] sm:text-[35px] ${className}`}>
      {light && <span className="mr-2 border-b-[3px] border-[#f58225]">{light}</span>}
      <span className="font-bold">{bold}</span>
    </h2>
  );
}
