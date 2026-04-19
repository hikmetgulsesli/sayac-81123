import type { CounterHistory } from '../types'

interface Props {
  gecmis: CounterHistory[]
  onGeriYukle: (deger: number) => void
  onTemizle: () => void
  onKapat: () => void
}

function formatTarih(timestamp: number): string {
  return new Date(timestamp).toLocaleString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function HistoryList({ gecmis, onGeriYukle, onTemizle, onKapat }: Props) {
  return (
    <aside
      className="fixed inset-y-0 right-0 z-40 w-full md:w-96 bg-surface-container-high shadow-[0_-20px_50px_rgba(0,0,0,0.5)] flex flex-col border-l border-outline-variant/15"
      role="complementary"
      aria-label="Geçmiş paneli"
    >
      <div className="p-6 flex items-center justify-between border-b border-outline-variant/20">
        <h2 className="font-headline font-bold text-3xl tracking-tight text-on-surface">Geçmiş</h2>
        <button
          onClick={onKapat}
          className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-highest cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
          aria-label="Geçmişi kapat"
        >
          <span className="material-symbols-outlined" aria-hidden="true">close</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {gecmis.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 gap-4 text-on-surface-variant">
            <span className="material-symbols-outlined text-5xl opacity-40" aria-hidden="true">history</span>
            <p className="font-body text-sm text-center opacity-60">Henüz geçmiş kaydı yok</p>
          </div>
        ) : (
          gecmis.map((kayit, i) => (
            <div
              key={kayit.timestamp}
              className="flex items-center justify-between bg-surface-container-low p-5 rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.1)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex flex-col gap-1">
                <span className={`font-headline font-bold text-2xl ${i === 0 ? 'text-primary' : 'text-on-surface'}`}>
                  {String(kayit.value).padStart(3, '0')}
                </span>
                <span className="font-label font-medium text-xs text-on-surface-variant uppercase tracking-widest">
                  {formatTarih(kayit.timestamp)}
                </span>
              </div>
              <button
                onClick={() => onGeriYukle(kayit.value)}
                className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-secondary hover:bg-secondary/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                title="Geri Yükle"
                aria-label={`${kayit.value} değerini geri yükle`}
              >
                <span className="material-symbols-outlined" aria-hidden="true">restore</span>
              </button>
            </div>
          ))
        )}
      </div>

      <div className="p-6 border-t border-outline-variant/20">
        <button
          onClick={onTemizle}
          disabled={gecmis.length === 0}
          className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl bg-surface-container-lowest text-error hover:bg-error/10 cursor-pointer font-body font-medium shadow-[0_10px_20px_rgba(0,0,0,0.2)] focus-visible:outline-2 focus-visible:outline-error disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined" aria-hidden="true">delete</span>
          <span>Geçmişi Temizle</span>
        </button>
      </div>
    </aside>
  )
}
