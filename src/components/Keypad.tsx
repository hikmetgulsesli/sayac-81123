import ActionButton from './ActionButton'

interface Props {
  onArttir: () => void
  onAzalt: () => void
  onSifirla: () => void
}

export default function Keypad({ onArttir, onAzalt, onSifirla }: Props) {
  return (
    <div
      className="w-full bg-surface-container-highest rounded-3xl p-6 flex items-center justify-between shadow-2xl shadow-black/40 border border-outline-variant/10"
      role="group"
      aria-label="Sayaç kontrolleri"
    >
      <ActionButton
        onClick={onAzalt}
        ariaLabel="Sayacı azalt"
        variant="default"
        className="w-20 h-20"
      >
        <span className="material-symbols-outlined text-3xl relative z-10" aria-hidden="true">remove</span>
        <span className="font-label text-xs uppercase tracking-wider font-semibold relative z-10">Azalt</span>
      </ActionButton>

      <ActionButton
        onClick={onArttir}
        ariaLabel="Sayacı arttır"
        variant="primary"
        className="w-24 h-24 rounded-[1.5rem]"
      >
        <span className="material-symbols-outlined text-4xl relative z-10" aria-hidden="true">add</span>
        <span className="font-label text-xs uppercase tracking-wider font-semibold relative z-10">Arttır</span>
      </ActionButton>

      <ActionButton
        onClick={onSifirla}
        ariaLabel="Sayacı sıfırla"
        variant="danger"
        className="w-20 h-20"
      >
        <span className="material-symbols-outlined text-3xl relative z-10" aria-hidden="true">restart_alt</span>
        <span className="font-label text-xs uppercase tracking-wider font-semibold relative z-10">Sıfırla</span>
      </ActionButton>
    </div>
  )
}
