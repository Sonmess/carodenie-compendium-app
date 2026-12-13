import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { load, persist, uid } from './persist.js'
import { scorePlayer, rankPlayers, activeCategories } from '../data/scoring.js'
import { randomIndex, SOLO_ROUNDS } from '../data/setup.js'

export const PLAYER_COLORS = ['#e05a5a', '#5fb85a', '#4f8fe0', '#b46ee0', '#e8b84a']
export const OSTARA = { name: 'Ostara', color: '#8c8c9e' }

/** Options that affect scoring for one player of a game. */
export function playerOptions(game, player) {
  return { animals: game.animals, isOstara: !!player.isOstara, difficulty: game.difficulty }
}

/** Totals, breakdowns and places of all players of a game. */
export function computeResults(game) {
  const results = game.players.map((p) => ({
    id: p.id,
    ...scorePlayer(game.scores[p.id] ?? {}, playerOptions(game, p)),
  }))
  const places = rankPlayers(results)
  return results.map((r) => ({ ...r, place: places[r.id] }))
}

export const useGameStore = defineStore('game', () => {
  /** The game in progress, or null. */
  const current = ref(load('carodenie:current', null))
  persist('carodenie:current', current)

  const isSolo = computed(() => current.value?.mode === 'solo')

  const results = computed(() => (current.value ? computeResults(current.value) : []))

  function newGame({ names, animals = false, longGame = false, difficulty = 'novice' }) {
    const solo = names.length === 1
    const players = names.map((name, i) => ({
      id: uid(),
      name: name.trim() || `Hráč ${i + 1}`,
      color: PLAYER_COLORS[i % PLAYER_COLORS.length],
    }))
    if (solo) players.push({ id: uid(), ...OSTARA, isOstara: true })
    const scores = Object.fromEntries(players.map((p) => [p.id, {}]))
    current.value = {
      id: uid(),
      createdAt: new Date().toISOString(),
      mode: solo ? 'solo' : 'multi',
      animals,
      longGame: solo ? false : longGame,
      difficulty: solo ? difficulty : null,
      players,
      // In the solo game Ostara always plays first.
      firstPlayerId: solo ? players[1].id : null,
      round: 1,
      cards: {},
      scores,
    }
    return current.value
  }

  function drawFirstPlayer() {
    if (!current.value) return null
    const candidates = current.value.players.filter((p) => !p.isOstara)
    const pick = candidates[randomIndex(candidates.length)]
    current.value.firstPlayerId = pick.id
    return pick
  }

  function setFirstPlayer(id) {
    if (current.value) current.value.firstPlayerId = id
  }

  /** Set a category total directly. Drops any per-card values for it. */
  function setScore(playerId, categoryId, value) {
    if (!current.value) return
    const entry = (current.value.scores[playerId] ??= {})
    entry[categoryId] = value
    const cards = current.value.cards?.[playerId]
    if (cards) delete cards[categoryId]
  }

  /** Per-card values of a category (e.g. [5, 4, 7, 3]); the total is their sum. */
  function setCards(playerId, categoryId, values) {
    if (!current.value) return
    const cards = ((current.value.cards ??= {})[playerId] ??= {})
    cards[categoryId] = values
    const entry = (current.value.scores[playerId] ??= {})
    entry[categoryId] = values.reduce((sum, v) => sum + v, 0)
  }

  function cardsOf(playerId, categoryId) {
    return current.value?.cards?.[playerId]?.[categoryId] ?? []
  }

  function setRound(round) {
    if (current.value) current.value.round = Math.min(SOLO_ROUNDS, Math.max(1, round))
  }

  /** Players ordered by turn order, starting with the first player. */
  const turnOrder = computed(() => {
    const game = current.value
    if (!game) return []
    const start = Math.max(
      0,
      game.players.findIndex((p) => p.id === game.firstPlayerId),
    )
    return [...game.players.slice(start), ...game.players.slice(0, start)]
  })

  /** Snapshot of the finished game, ready for history. */
  function finishGame() {
    const game = current.value
    if (!game) return null
    const res = computeResults(game)
    const finished = {
      // JSON copy: structuredClone cannot clone Vue reactive proxies.
      ...JSON.parse(JSON.stringify(game)),
      finishedAt: new Date().toISOString(),
      results: res,
      categories: Object.fromEntries(
        game.players.map((p) => [p.id, activeCategories(playerOptions(game, p)).map((c) => c.id)]),
      ),
    }
    current.value = null
    return finished
  }

  function abandon() {
    current.value = null
  }

  return {
    current,
    isSolo,
    results,
    turnOrder,
    newGame,
    drawFirstPlayer,
    setFirstPlayer,
    setScore,
    setCards,
    cardsOf,
    setRound,
    finishGame,
    abandon,
  }
})
