import type { CounterHistory } from '../types'

export interface UseHistoryReturn {
  gecmis: CounterHistory[]
  bosmu: boolean
  sonDeger: number | null
}

export function useHistory(gecmis: CounterHistory[]): UseHistoryReturn {
  return {
    gecmis,
    bosmu: gecmis.length === 0,
    sonDeger: gecmis.length > 0 ? gecmis[0].value : null,
  }
}
