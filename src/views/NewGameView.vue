<script setup>
import InstallCard from '../components/InstallCard.vue'
import { ref, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useGameStore, PLAYER_COLORS } from '../stores/game.js'
import { useHistoryStore } from '../stores/history.js'
import { DIFFICULTIES } from '../data/scoring.js'
import { goalsFor } from '../data/setup.js'
import AppIcon from '../components/AppIcon.vue'

const router = useRouter()
const route = useRoute()
const game = useGameStore()
const history = useHistoryStore()

// "Nová hra s rovnakými hráčmi" passes names in the query.
const presetNames = typeof route.query.names === 'string' ? route.query.names.split('|').filter(Boolean) : []

const count = ref(presetNames.length >= 1 && presetNames.length <= 5 ? presetNames.length : 3)
const names = ref(Array.from({ length: 5 }, (_, i) => presetNames[i] ?? ''))
const animals = ref(route.query.animals === '1')
const longGame = ref(false)
const difficulty = ref('novice')

const isSolo = computed(() => count.value === 1)
const goals = computed(() => (isSolo.value ? null : goalsFor(count.value, { longGame: longGame.value })))

const suggestions = computed(() => history.knownNames)

watch(count, () => {
  // Fill empty slots with names used before, so regular groups start quickly.
  const used = new Set(names.value.slice(0, count.value).filter(Boolean))
  const pool = suggestions.value.filter((n) => !used.has(n))
  for (let i = 0; i < count.value; i++) {
    if (!names.value[i] && pool.length) names.value[i] = pool.shift()
  }
}, { immediate: true })

function start() {
  game.newGame({
    names: names.value.slice(0, count.value),
    animals: animals.value,
    longGame: longGame.value,
    difficulty: difficulty.value,
  })
  router.push({ name: 'setup' })
}

function abandon() {
  if (confirm('Naozaj zahodiť rozohranú hru? Body sa neuložia.')) game.abandon()
}

const currentSummary = computed(() => {
  const g = game.current
  if (!g) return ''
  const humans = g.players.filter((p) => !p.isOstara).map((p) => p.name)
  return g.mode === 'solo' ? `Sólo: ${humans[0]} proti Ostare` : humans.join(', ')
})
</script>

<template>
  <section class="view">
    <InstallCard />
    <div v-if="game.current" class="card resume-card">
      <h2>Rozohraná hra</h2>
      <p class="muted">{{ currentSummary }}</p>
      <div class="btn-row">
        <RouterLink class="btn btn-primary" :to="{ name: 'score' }">Pokračovať v zápise</RouterLink>
        <RouterLink class="btn" :to="{ name: 'setup' }">Príprava</RouterLink>
        <button class="btn btn-ghost" type="button" @click="abandon">Zahodiť</button>
      </div>
    </div>

    <div class="card">
      <h1 class="view-title">Nová hra</h1>

      <fieldset class="field">
        <legend>Počet hráčov</legend>
        <div class="segmented" role="radiogroup" aria-label="Počet hráčov">
          <button
            v-for="n in 5"
            :key="n"
            type="button"
            role="radio"
            :aria-checked="count === n"
            :class="{ selected: count === n }"
            @click="count = n"
          >
            {{ n }}
          </button>
        </div>
        <p v-if="isSolo" class="muted small">Sólo hra proti Ostare – 15 kôl.</p>
      </fieldset>

      <fieldset class="field">
        <legend>{{ isSolo ? 'Tvoje meno' : 'Mená hráčov' }}</legend>
        <div v-for="i in count" :key="i" class="name-row">
          <span class="player-dot" :style="{ background: PLAYER_COLORS[i - 1] }"></span>
          <input
            v-model="names[i - 1]"
            class="text-input"
            type="text"
            :placeholder="`Hráč ${i}`"
            maxlength="24"
            list="known-names"
            autocomplete="off"
            :aria-label="`Meno hráča ${i}`"
          />
        </div>
        <datalist id="known-names">
          <option v-for="n in suggestions" :key="n" :value="n" />
        </datalist>
      </fieldset>

      <fieldset v-if="isSolo" class="field">
        <legend>Obtiažnosť</legend>
        <label v-for="d in DIFFICULTIES" :key="d.id" class="radio-card" :class="{ selected: difficulty === d.id }">
          <input v-model="difficulty" type="radio" name="difficulty" :value="d.id" />
          <span>
            <strong>{{ d.name }}</strong>
            <span class="muted small">{{ d.description }}</span>
          </span>
        </label>
      </fieldset>

      <fieldset class="field">
        <legend>Varianty</legend>
        <label class="toggle">
          <input v-model="animals" type="checkbox" />
          <span class="toggle-track"><span class="toggle-thumb"></span></span>
          <span>
            <strong>Variant so zvieratami</strong>
            <span class="muted small">Pridá bodovanie za rôzne zvieratá (až 25 b).</span>
          </span>
        </label>
        <label v-if="!isSolo" class="toggle">
          <input v-model="longGame" type="checkbox" />
          <span class="toggle-track"><span class="toggle-thumb"></span></span>
          <span>
            <strong>Dlhšia hra</strong>
            <span class="muted small">Jeden ťažký cieľ navyše.</span>
          </span>
        </label>
      </fieldset>

      <p v-if="goals" class="goal-preview">
        <AppIcon name="token" :size="18" />
        {{ goals.total }} cieľov: {{ goals.hard }} ťažké + {{ goals.easy }} jednoduché
      </p>

      <button class="btn btn-primary btn-block" type="button" @click="start">
        {{ game.current ? 'Začať novú hru' : 'Pripraviť hru' }}
        <AppIcon name="arrow-right" />
      </button>
      <p v-if="game.current" class="muted small center">Rozohraná hra sa tým zahodí.</p>
    </div>
  </section>
</template>
