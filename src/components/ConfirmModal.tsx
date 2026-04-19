interface Props {
  mesaj: string
  onOnayla: () => void
  onIptal: () => void
}

export default function ConfirmModal({ mesaj, onOnayla, onIptal }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-baslik"
      onClick={onIptal}
    >
      <div
        className="bg-surface-container rounded-3xl p-8 mx-4 max-w-sm w-full shadow-2xl border border-outline-variant/20"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex flex-col items-center gap-4 mb-8">
          <span className="material-symbols-outlined text-5xl text-error" aria-hidden="true">warning</span>
          <h2 id="confirm-modal-baslik" className="font-headline font-bold text-xl text-on-surface text-center">
            {mesaj}
          </h2>
          <p className="text-on-surface-variant text-sm text-center font-body">
            Bu işlem geri alınamaz.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onIptal}
            className="flex-1 px-6 py-4 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-body font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
          >
            İptal
          </button>
          <button
            onClick={onOnayla}
            className="flex-1 px-6 py-4 rounded-xl bg-gradient-to-br from-error to-error-container text-on-error hover:opacity-90 font-body font-semibold shadow-[0_10px_20px_rgba(255,180,171,0.1)] flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-error"
          >
            <span className="material-symbols-outlined" aria-hidden="true">restart_alt</span>
            Sıfırla
          </button>
        </div>
      </div>
    </div>
  )
}
