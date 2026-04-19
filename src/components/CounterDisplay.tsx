interface Props {
  deger: number
}

export default function CounterDisplay({ deger }: Props) {
  return (
    <div
      className="relative w-full aspect-square max-w-[320px] bg-surface-container-low rounded-[40px] flex flex-col items-center justify-center shadow-[0px_40px_80px_rgba(0,0,0,0.2)] border border-outline-variant/15 overflow-hidden"
      role="region"
      aria-label="Sayaç göstergesi"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" aria-hidden="true" />
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <p className="text-on-surface-variant font-label text-sm tracking-[0.2em] uppercase font-semibold mb-4 z-10">
        Mevcut Değer
      </p>
      <div
        className="text-[120px] leading-none font-headline font-bold text-primary tracking-tighter z-10 drop-shadow-[0_0_30px_rgba(233,69,96,0.3)]"
        aria-live="polite"
        aria-atomic="true"
        aria-label={`Sayaç değeri: ${deger}`}
      >
        {deger}
      </div>
    </div>
  )
}
