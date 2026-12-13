import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { load, persist } from './persist.js'

export const useHistoryStore = defineStore('history', () => {
  /** Finished games, newest first. */
  const games = ref(load('carodenie:history', []))
  persist('carodenie:history', games)

  function add(game) {
    games.value.unshift(game)
  }

  function remove(id) {
    games.value = games.value.filter((g) => g.id !== id)
  }

  function byId(id) {
    return games.value.find((g) => g.id === id) ?? null
  }

  /** Player names used before, most frequent first – for name suggestions. */
  const knownNames = computed(() => {
    const counts = new Map()
    for (const g of games.value) {
      for (const p of g.players) {
        if (!p.isOstara) counts.set(p.name, (counts.get(p.name) ?? 0) + 1)
      }
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name)
  })

  /** Per-player statistics across all multiplayer and solo games. */
  const stats = computed(() => {
    const byName = new Map()
    for (const g of games.value) {
      for (const p of g.players) {
        const r = g.results.find((x) => x.id === p.id)
        if (!r) continue
        const s = byName.get(p.name) ?? { name: p.name, isOstara: !!p.isOstara, games: 0, wins: 0, best: 0, sum: 0 }
        s.games += 1
        s.sum += r.total
        s.best = Math.max(s.best, r.total)
        if (r.place === 1) s.wins += 1
        byName.set(p.name, s)
      }
    }
    return [...byName.values()]
      .map((s) => ({ ...s, average: Math.round((s.sum / s.games) * 10) / 10 }))
      .sort((a, b) => b.wins - a.wins || b.average - a.average)
  })

  const bestGame = computed(() => {
    let best = null
    for (const g of games.value) {
      for (const r of g.results) {
        const p = g.players.find((x) => x.id === r.id)
        if (p?.isOstara) continue
        if (!best || r.total > best.total) best = { total: r.total, name: p?.name, gameId: g.id, date: g.finishedAt }
      }
    }
    return best
  })

  function exportJson() {
    return JSON.stringify({ app: 'carodenie', version: 1, games: games.value }, null, 2)
  }

  /** Merge games from an exported file, skipping ones already present. Returns number added. */
  function importJson(text) {
    const data = JSON.parse(text)
    const incoming = Array.isArray(data) ? data : data.games
    if (!Array.isArray(incoming)) throw new Error('Súbor neobsahuje zoznam hier.')
    const known = new Set(games.value.map((g) => g.id))
    const fresh = incoming.filter((g) => g && g.id && Array.isArray(g.players) && Array.isArray(g.results) && !known.has(g.id))
    games.value = [...games.value, ...fresh].sort((a, b) => (b.finishedAt ?? '').localeCompare(a.finishedAt ?? ''))
    return fresh.length
  }

  return { games, add, remove, byId, knownNames, stats, bestGame, exportJson, importJson }
})
