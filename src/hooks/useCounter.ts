import { useState, useCallback } from 'react'
import { loadCounterState, saveCounterState, addToHistory } from '../utils/storage'
import type { CounterState } from '../types'

export interface UseCounterReturn {
  count: number
  history: CounterState['history']
  arttir: () => void
  azalt: () => void
  sifirla: () => void
  geriYukle: (deger: number) => void
  gecmisiTemizle: () => void
}

export function useCounter(): UseCounterReturn {
  const [durum, setDurum] = useState<CounterState>(loadCounterState)

  const guncelle = useCallback((yeniDeger: number) => {
    setDurum(prev => {
      const yeniDurum = addToHistory(prev, yeniDeger)
      saveCounterState(yeniDurum)
      return yeniDurum
    })
  }, [])

  const arttir = useCallback(() => {
    setDurum(prev => {
      const yeniDurum = addToHistory(prev, prev.count + 1)
      saveCounterState(yeniDurum)
      return yeniDurum
    })
  }, [])

  const azalt = useCallback(() => {
    setDurum(prev => {
      const yeniDurum = addToHistory(prev, prev.count - 1)
      saveCounterState(yeniDurum)
      return yeniDurum
    })
  }, [])

  const sifirla = useCallback(() => {
    guncelle(0)
  }, [guncelle])

  const geriYukle = useCallback((deger: number) => {
    guncelle(deger)
  }, [guncelle])

  const gecmisiTemizle = useCallback(() => {
    setDurum(prev => {
      const yeniDurum = { count: prev.count, history: [] }
      saveCounterState(yeniDurum)
      return yeniDurum
    })
  }, [])

  return {
    count: durum.count,
    history: durum.history,
    arttir,
    azalt,
    sifirla,
    geriYukle,
    gecmisiTemizle,
  }
}
