import { watch } from 'vue'

/** Read JSON from localStorage, falling back when missing or corrupt. */
export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

/** Keep a ref in sync with localStorage. */
export function persist(key, source) {
  watch(
    source,
    (value) => {
      try {
        if (value === null || value === undefined) localStorage.removeItem(key)
        else localStorage.setItem(key, JSON.stringify(value))
      } catch {
        // storage full or disabled – the app still works for this session
      }
    },
    { deep: true },
  )
}

export function uid() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}
