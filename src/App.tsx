import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { useCounter } from './hooks/useCounter'
import { useTheme } from './hooks/useTheme'
import CounterDisplay from './components/CounterDisplay'
import Keypad from './components/Keypad'
import HistoryList from './components/HistoryList'
import ThemeToggle from './components/ThemeToggle'
import ConfirmModal from './components/ConfirmModal'

function AnaSayfa() {
  const { count, history, arttir, azalt, sifirla, geriYukle, gecmisiTemizle } = useCounter()
  const { tema, temaDegistir } = useTheme()
  const [modalAcik, setModalAcik] = useState(false)
  const [gecmisAcik, setGecmisAcik] = useState(false)
  const [aktifSekme, setAktifSekme] = useState<'anasayfa' | 'gecmis' | 'ayarlar'>('anasayfa')

  const sifirlaIste = () => setModalAcik(true)
  const sifirlaOnayla = () => { sifirla(); setModalAcik(false) }
  const geriYukleVeKapat = (deger: number) => { geriYukle(deger); setGecmisAcik(false); setAktifSekme('anasayfa') }

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary">
      {/* TopAppBar */}
      <header className="sticky top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl shadow-[0px_20px_40px_rgba(0,0,0,0.12)]">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
          <h1 className="text-2xl font-bold tracking-tighter text-[#e94560] font-headline">Sayaç-81123</h1>
          <div className="flex items-center gap-2">
            <ThemeToggle tema={tema} onDegistir={temaDegistir} />
            <Link
              to="/ayarlar"
              className="p-2 rounded-full text-slate-400 hover:bg-slate-800/50 hover:text-[#fc536d] cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              aria-label="Ayarlara git"
            >
              <span className="material-symbols-outlined" aria-hidden="true">settings</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Side Nav (Desktop) */}
        <nav className="hidden md:flex h-screen sticky top-0 w-72 rounded-r-2xl bg-slate-900 shadow-2xl shadow-black/50 flex-col p-6 gap-8" aria-label="Ana navigasyon">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#e94560] to-[#fc536d] flex items-center justify-center shadow-lg shadow-[#e94560]/20">
              <span className="material-symbols-outlined text-white text-2xl" aria-hidden="true">functions</span>
            </div>
            <div>
              <h2 className="text-xl font-bold font-headline text-[#e94560]">Sayaç-81123</h2>
              <p className="font-body font-medium text-sm text-slate-400">Hassas Sayaç</p>
            </div>
          </div>
          <ul className="flex flex-col gap-2 flex-1" role="list">
            <li>
              <button
                onClick={() => { setGecmisAcik(false); setAktifSekme('anasayfa') }}
                className="w-full flex items-center gap-4 px-4 py-3 bg-gradient-to-br from-[#e94560] to-[#fc536d] text-white rounded-xl shadow-lg shadow-[#e94560]/20 font-body font-medium text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                aria-current="page"
              >
                <span className="material-symbols-outlined" aria-hidden="true">speed</span>
                Gösterge Paneli
              </button>
            </li>
            <li>
              <button
                onClick={() => { setGecmisAcik(true); setAktifSekme('gecmis') }}
                className="w-full flex items-center gap-4 px-4 py-3 text-slate-400 hover:bg-slate-800 rounded-xl transition-all duration-300 font-body font-medium text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">history</span>
                Geçmiş
              </button>
            </li>
            <li>
              <Link
                to="/ayarlar"
                className="flex items-center gap-4 px-4 py-3 text-slate-400 hover:bg-slate-800 rounded-xl transition-all duration-300 font-body font-medium text-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">settings</span>
                Ayarlar
              </Link>
            </li>
          </ul>
          <button
            onClick={arttir}
            className="w-full py-4 rounded-xl bg-surface-container-high hover:bg-surface-bright text-on-surface font-label font-semibold flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined" aria-hidden="true">add</span>
            Yeni Sayaç
          </button>
        </nav>

        {/* Main Content */}
        <main className="flex-1 flex flex-col relative pb-24 md:pb-0">
          <div className="flex-1 p-6 md:p-12 flex flex-col items-center justify-center min-h-[calc(100vh-160px)]">
            <div className="w-full max-w-md flex flex-col items-center gap-12">
              <CounterDisplay deger={count} />
              <Keypad onArttir={arttir} onAzalt={azalt} onSifirla={sifirlaIste} />
            </div>
          </div>
        </main>
      </div>

      {/* Bottom Nav (Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-slate-950/90 backdrop-blur-2xl rounded-t-[32px] bg-slate-900 shadow-[0_-10px_30px_rgba(0,0,0,0.3)]" aria-label="Alt navigasyon">
        <button
          onClick={() => { setAktifSekme('anasayfa'); setGecmisAcik(false) }}
          className={`flex flex-col items-center justify-center rounded-2xl px-6 py-2 font-body font-semibold text-[10px] uppercase tracking-widest cursor-pointer ${aktifSekme === 'anasayfa' ? 'bg-[#e94560] text-white scale-110 -translate-y-2 shadow-lg shadow-[#e94560]/40' : 'text-slate-500 hover:text-[#fc536d]'}`}
          aria-label="Ana sayfa"
          aria-current={aktifSekme === 'anasayfa' ? 'page' : undefined}
        >
          <span className="material-symbols-outlined" aria-hidden="true">add_circle</span>
          <span className="mt-1">Ana Sayfa</span>
        </button>
        <button
          onClick={() => { setGecmisAcik(true); setAktifSekme('gecmis') }}
          className={`flex flex-col items-center justify-center rounded-2xl px-6 py-2 font-body font-semibold text-[10px] uppercase tracking-widest cursor-pointer ${aktifSekme === 'gecmis' ? 'bg-[#e94560] text-white scale-110 -translate-y-2 shadow-lg shadow-[#e94560]/40' : 'text-slate-500 hover:text-[#fc536d]'}`}
          aria-label="Geçmiş"
          aria-current={aktifSekme === 'gecmis' ? 'page' : undefined}
        >
          <span className="material-symbols-outlined" aria-hidden="true">receipt_long</span>
          <span className="mt-1">Geçmiş</span>
        </button>
        <Link
          to="/ayarlar"
          onClick={() => setAktifSekme('ayarlar')}
          className={`flex flex-col items-center justify-center rounded-2xl px-6 py-2 font-body font-semibold text-[10px] uppercase tracking-widest cursor-pointer ${aktifSekme === 'ayarlar' ? 'bg-[#e94560] text-white scale-110 -translate-y-2 shadow-lg shadow-[#e94560]/40' : 'text-slate-500 hover:text-[#fc536d]'}`}
          aria-label="Ayarlar"
        >
          <span className="material-symbols-outlined" aria-hidden="true">tune</span>
          <span className="mt-1">Ayarlar</span>
        </Link>
      </nav>

      {modalAcik && (
        <ConfirmModal
          mesaj="Sayacı sıfırlamak istediğinizden emin misiniz?"
          onOnayla={sifirlaOnayla}
          onIptal={() => setModalAcik(false)}
        />
      )}

      {gecmisAcik && (
        <HistoryList
          gecmis={history}
          onGeriYukle={geriYukleVeKapat}
          onTemizle={gecmisiTemizle}
          onKapat={() => { setGecmisAcik(false); setAktifSekme('anasayfa') }}
        />
      )}
    </div>
  )
}

function AyarlarSayfasi() {
  const { tema, temaDegistir } = useTheme()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background font-body antialiased">
      <header className="sticky top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl shadow-[0px_20px_40px_rgba(0,0,0,0.12)]">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="p-2 rounded-full text-slate-400 hover:bg-slate-800/50 hover:text-[#fc536d] cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              aria-label="Geri dön"
            >
              <span className="material-symbols-outlined" aria-hidden="true">arrow_back</span>
            </button>
            <h1 className="text-2xl font-bold tracking-tighter text-[#e94560] font-headline">Ayarlar</h1>
          </div>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center p-6 md:p-12">
        <div className="w-full max-w-lg flex flex-col gap-4">
          <h2 className="font-headline font-bold text-2xl text-on-surface mb-4">Uygulama Ayarları</h2>
          <div className="bg-surface-container rounded-2xl p-6 flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="font-label font-semibold text-on-surface">Tema</span>
              <span className="font-body text-sm text-on-surface-variant">
                {tema === 'dark' ? 'Koyu tema aktif' : 'Açık tema aktif'}
              </span>
            </div>
            <button
              onClick={temaDegistir}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              aria-label={tema === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {tema === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
              <span className="font-label text-sm font-medium">{tema === 'dark' ? 'Açık' : 'Koyu'}</span>
            </button>
          </div>
          <div className="bg-surface-container rounded-2xl p-6 flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="font-label font-semibold text-on-surface">Dil</span>
              <span className="font-body text-sm text-on-surface-variant">Türkçe</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">language</span>
          </div>
          <div className="bg-surface-container rounded-2xl p-6 flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="font-label font-semibold text-on-surface">Versiyon</span>
              <span className="font-body text-sm text-on-surface-variant">1.0.0</span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">info</span>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AnaSayfa />} />
        <Route path="/ayarlar" element={<AyarlarSayfasi />} />
      </Routes>
    </BrowserRouter>
  )
}
