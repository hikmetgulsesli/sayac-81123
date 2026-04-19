import { useState, useEffect, useCallback } from 'react'
import { loadTheme, saveTheme } from '../utils/storage'
import type { Theme } from '../types'

export interface UseThemeReturn {
  tema: Theme
  temaDegistir: () => void
  koyu: boolean
}

export function useTheme(): UseThemeReturn {
  const [tema, setTema] = useState<Theme>(loadTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'dark')
    saveTheme(tema)
  }, [tema])

  const temaDegistir = useCallback(() => {
    setTema(t => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  return { tema, temaDegistir, koyu: tema === 'dark' }
}
