import { describe, it, expect } from 'vitest'
import { activeCategories, categoryPoints, scorePlayer, rankPlayers, CATEGORIES } from './scoring.js'
import { goalsFor, soloStage, multiplayerSteps } from './setup.js'

const cat = (id) => CATEGORIES.find((c) => c.id === id)

describe('categoryPoints', () => {
  it('scores different tools on the 1/3/6/10/15 scale', () => {
    expect([0, 1, 2, 3, 4, 5].map((n) => categoryPoints(cat('tools'), n))).toEqual([0, 1, 3, 6, 10, 15])
  })
  it('caps tools at 5 kinds and ignores junk', () => {
    expect(categoryPoints(cat('tools'), 9)).toBe(15)
    expect(categoryPoints(cat('tools'), -2)).toBe(0)
    expect(categoryPoints(cat('tools'), 'abc')).toBe(0)
  })
  it('gives 1 point per different resource, max 5', () => {
    expect(categoryPoints(cat('resources'), 3)).toBe(3)
    expect(categoryPoints(cat('resources'), 7)).toBe(5)
  })
  it('scores different animals on the 3/7/12/18/25 scale', () => {
    expect([0, 1, 2, 3, 4, 5].map((n) => categoryPoints(cat('animals'), n))).toEqual([0, 3, 7, 12, 18, 25])
    expect(categoryPoints(cat('animals'), 9)).toBe(25)
  })
})

describe('activeCategories', () => {
  it('hides animals without the variant', () => {
    expect(activeCategories().map((c) => c.id)).toEqual(['elixirs', 'witches', 'tools', 'goals', 'resources'])
    expect(activeCategories({ animals: true }).map((c) => c.id)).toContain('animals')
  })
  it('never scores tools for Ostara and skips goals on novice difficulty', () => {
    const ids = activeCategories({ isOstara: true, difficulty: 'novice' }).map((c) => c.id)
    expect(ids).toEqual(['elixirs', 'witches', 'resources'])
    const hard = activeCategories({ isOstara: true, difficulty: 'grandmaster', animals: true }).map((c) => c.id)
    expect(hard).toEqual(['elixirs', 'witches', 'goals', 'resources', 'animals'])
  })
})

describe('scorePlayer', () => {
  it('sums all categories', () => {
    const r = scorePlayer({ elixirs: 18, witches: 24, tools: 4, goals: 6, resources: 3 })
    expect(r.breakdown).toEqual({ elixirs: 18, witches: 24, tools: 10, goals: 6, resources: 3 })
    expect(r.total).toBe(61)
  })
  it('ignores animals when the variant is off', () => {
    expect(scorePlayer({ elixirs: 5, animals: 2 }).total).toBe(5)
    expect(scorePlayer({ elixirs: 5, animals: 2 }, { animals: true }).total).toBe(12)
  })
  it('ignores tools for Ostara', () => {
    expect(scorePlayer({ elixirs: 5, tools: 5 }, { isOstara: true }).total).toBe(5)
  })
})

describe('rankPlayers', () => {
  it('shares places on ties', () => {
    const places = rankPlayers([
      { id: 'a', total: 40 },
      { id: 'b', total: 52 },
      { id: 'c', total: 40 },
      { id: 'd', total: 12 },
    ])
    expect(places).toEqual({ b: 1, a: 2, c: 2, d: 4 })
  })
})

describe('setup', () => {
  it('lays out goals by player count', () => {
    expect(goalsFor(5)).toEqual({ hard: 4, easy: 4, total: 8 })
    expect(goalsFor(4)).toEqual({ hard: 4, easy: 3, total: 7 })
    expect(goalsFor(3)).toEqual({ hard: 4, easy: 2, total: 6 })
    expect(goalsFor(2)).toEqual({ hard: 3, easy: 2, total: 5 })
    expect(goalsFor(2, { longGame: true })).toEqual({ hard: 4, easy: 2, total: 6 })
  })
  it('only removes cards with 3+ players', () => {
    const titles = (n) => multiplayerSteps({ playerCount: n, animals: false, longGame: false }).map((s) => s.title)
    expect(titles(2)).not.toContain('Odložte karty')
    expect(titles(3)).toContain('Odložte karty')
  })
  it('maps solo rounds to stages', () => {
    expect([1, 5, 6, 10, 11, 15].map(soloStage)).toEqual([1, 1, 2, 2, 3, 3])
  })
})
