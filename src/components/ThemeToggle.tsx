import type { Theme } from '../types'

interface Props {
  tema: Theme
  onDegistir: () => void
}

export default function ThemeToggle({ tema, onDegistir }: Props) {
  return (
    <button
      onClick={onDegistir}
      className="p-2 rounded-full text-slate-400 hover:bg-slate-800/50 hover:text-[#fc536d] cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
      aria-label={tema === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
    >
      <span className="material-symbols-outlined" aria-hidden="true">
        {tema === 'dark' ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  )
}
