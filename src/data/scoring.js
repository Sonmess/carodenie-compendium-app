// Final scoring of Čarodenie, as described on page 6 of the official rules.
//
// type 'sum'      – the player enters the sum of points printed on cards/tokens
// type 'distinct' – the player enters how many DIFFERENT kinds they have,
//                   points come from `scale[count]`

export const CATEGORIES = [
  {
    id: 'elixirs',
    name: 'Uvarené elixíry',
    short: 'Elixíry',
    hint: 'Body na uvarených elixíroch v klane.',
    cards: true, // can be entered card by card
    icon: 'cauldron',
    type: 'sum',
    max: 99,
  },
  {
    id: 'witches',
    name: 'Čarodejnice v klane',
    short: 'Čarodejnice',
    hint: 'Body na čarodejniciach v klane (nie v ruke).',
    cards: true,
    icon: 'hat',
    type: 'sum',
    max: 99,
  },
  {
    id: 'tools',
    name: 'Rôzne nástroje',
    short: 'Nástroje',
    hint: 'Koľko RÔZNYCH nástrojov máte v klane? (max. 15 b za 5 druhov)',
    icon: 'tool',
    type: 'distinct',
    scale: [0, 1, 3, 6, 10, 15],
    ostara: false, // Ostara never scores tools
  },
  {
    id: 'goals',
    name: 'Žetóny cieľov',
    short: 'Ciele',
    hint: 'Body na získaných žetónoch cieľov.',
    cards: true,
    icon: 'token',
    type: 'sum',
    max: 99,
  },
  {
    id: 'resources',
    name: 'Rôzne suroviny',
    short: 'Suroviny',
    hint: 'Koľko RÔZNYCH surovín vám zostalo? 1 bod za každú (max. 5 b).',
    icon: 'drop',
    type: 'distinct',
    scale: [0, 1, 2, 3, 4, 5],
  },
  {
    id: 'animals',
    name: 'Zvieratá v klane',
    short: 'Zvieratá',
    hint: 'Koľko RÔZNYCH zvierat máte v klane? (3 / 7 / 12 / 18 / 25 b)',
    icon: 'cat',
    type: 'distinct',
    scale: [0, 3, 7, 12, 18, 25],
    variant: 'animals', // only when playing with the animal variant
  },
]

export const DIFFICULTIES = [
  {
    id: 'novice',
    name: 'Nová učnica',
    description: 'Ostara vôbec neplní ciele.',
    ostaraGoals: false,
  },
  {
    id: 'experienced',
    name: 'Skúsená čarodejnica',
    description: 'Hrá sa s piatimi ťažkými cieľmi.',
    hardGoals: 5,
    ostaraGoals: true,
  },
  {
    id: 'grandmaster',
    name: 'Veľmajsterka klanu',
    description: 'Hrá sa s piatimi ťažkými cieľmi.',
    hardGoals: 5,
    ostaraGoals: true,
  },
]

export function getDifficulty(id) {
  return DIFFICULTIES.find((d) => d.id === id) ?? DIFFICULTIES[0]
}

/**
 * Categories that apply to a given player.
 * @param {{animals?: boolean, isOstara?: boolean, difficulty?: string}} options
 */
export function activeCategories({ animals = false, isOstara = false, difficulty } = {}) {
  return CATEGORIES.filter((c) => {
    if (c.variant === 'animals' && !animals) return false
    if (isOstara) {
      if (c.ostara === false) return false
      if (c.id === 'goals' && !getDifficulty(difficulty).ostaraGoals) return false
    }
    return true
  })
}

function clampInt(value, min, max) {
  const n = Math.trunc(Number(value))
  if (!Number.isFinite(n)) return 0
  return Math.min(max, Math.max(min, n))
}

/** Points a single category is worth for the entered value. */
export function categoryPoints(category, value) {
  if (category.type === 'distinct') {
    const count = clampInt(value, 0, category.scale.length - 1)
    return category.scale[count]
  }
  return clampInt(value, 0, category.max ?? 999)
}

/**
 * Score one player.
 * @param {Record<string, number>} values  raw entries keyed by category id
 * @param {{animals?: boolean, isOstara?: boolean, difficulty?: string}} options
 * @returns {{ total: number, breakdown: Record<string, number> }}
 */
export function scorePlayer(values = {}, options = {}) {
  const breakdown = {}
  let total = 0
  for (const category of activeCategories(options)) {
    const points = categoryPoints(category, values[category.id] ?? 0)
    breakdown[category.id] = points
    total += points
  }
  return { total, breakdown }
}

/**
 * Standard competition ranking ("1224"): tied players share a place.
 * @param {{id: string, total: number}[]} results
 * @returns {Record<string, number>} place keyed by id
 */
export function rankPlayers(results) {
  const sorted = [...results].sort((a, b) => b.total - a.total)
  const places = {}
  sorted.forEach((r, i) => {
    places[r.id] = i > 0 && r.total === sorted[i - 1].total ? places[sorted[i - 1].id] : i + 1
  })
  return places
}
