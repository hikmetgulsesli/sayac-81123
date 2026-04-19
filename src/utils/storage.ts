import type { CounterState, Theme } from '../types'

const COUNTER_KEY = 'sayac_counter_state'
const THEME_KEY = 'sayac_theme'
const MAX_HISTORY = 5

export function loadCounterState(): CounterState {
  try {
    const raw = localStorage.getItem(COUNTER_KEY)
    if (!raw) return { count: 0, history: [] }
    return JSON.parse(raw) as CounterState
  } catch {
    return { count: 0, history: [] }
  }
}

export function saveCounterState(state: CounterState): void {
  localStorage.setItem(COUNTER_KEY, JSON.stringify(state))
}

export function addToHistory(state: CounterState, newValue: number): CounterState {
  const entry = { value: newValue, timestamp: Date.now() }
  const history = [entry, ...state.history].slice(0, MAX_HISTORY)
  return { count: newValue, history }
}

export function loadTheme(): Theme {
  const saved = localStorage.getItem(THEME_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return 'dark'
}

export function saveTheme(theme: Theme): void {
  localStorage.setItem(THEME_KEY, theme)
}
