<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHistoryStore } from '../stores/history.js'
import { CATEGORIES, getDifficulty } from '../data/scoring.js'
import AppIcon from '../components/AppIcon.vue'
import ConfettiBurst from '../components/ConfettiBurst.vue'
import { playFanfare, playDefeat, isSoundOn, setSoundOn, unlockAudio } from '../celebration.js'

const route = useRoute()
const router = useRouter()
const history = useHistoryStore()

const game = computed(() => history.byId(route.params.id))

const rows = computed(() => {
  if (!game.value) return []
  return [...game.value.results]
    .sort((a, b) => a.place - b.place)
    .map((r) => ({ ...r, player: game.value.players.find((p) => p.id === r.id) }))
})

const winners = computed(() => rows.value.filter((r) => r.place === 1))

const headline = computed(() => {
  const w = winners.value
  if (!w.length) return ''
  if (game.value.mode === 'solo') {
    if (w.length > 1) return 'Remíza s Ostarou!'
    return w[0].player.isOstara ? 'Ostara vyhrala…' : 'Porazil(a) si Ostaru!'
  }
  if (w.length > 1) return `Remíza: ${w.map((r) => r.player.name).join(' a ')}`
  return `Víťaz: ${w[0].player.name}`
})

/** Categories shown in the table: any category scored by at least one player. */
const columns = computed(() => {
  if (!game.value) return []
  const used = new Set(Object.values(game.value.categories ?? {}).flat())
  return CATEGORIES.filter((c) => used.has(c.id))
})

function cell(row, categoryId) {
  const active = game.value.categories?.[row.id]?.includes(categoryId)
  return active ? row.breakdown[categoryId] ?? 0 : '–'
}

const dateLabel = computed(() =>
  game.value ? new Date(game.value.finishedAt).toLocaleString('sk-SK', { dateStyle: 'medium', timeStyle: 'short' }) : '',
)

const confetti = ref(null)
const soundOn = ref(isSoundOn())

/** Ostara won (solo, sole winner) – no confetti, just a sad tune. */
const ostaraWon = computed(
  () => game.value?.mode === 'solo' && winners.value.length === 1 && winners.value[0].player.isOstara,
)

function celebrate() {
  if (ostaraWon.value) {
    playDefeat()
    return
  }
  confetti.value?.fire()
  playFanfare()
}

function toggleSound() {
  soundOn.value = !soundOn.value
  setSoundOn(soundOn.value)
  if (soundOn.value) unlockAudio()
}

onMounted(() => {
  // Celebrate only right after finishing a game, not when reopening it from history.
  if (game.value && window.history.state?.celebrate) {
    window.history.replaceState({ ...window.history.state, celebrate: false }, '')
    setTimeout(celebrate, 250)
  }
})

function playAgain() {
  const names = game.value.players.filter((p) => !p.isOstara).map((p) => p.name)
  router.push({ name: 'new', query: { names: names.join('|'), animals: game.value.animals ? '1' : undefined } })
}
</script>

<template>
  <section v-if="game" class="view">
    <ConfettiBurst ref="confetti" />
    <div class="card results-hero" :class="{ 'is-defeat': ostaraWon }">
      <button
        class="sound-toggle"
        type="button"
        :aria-pressed="soundOn"
        :title="soundOn ? 'Vypnúť zvuk' : 'Zapnúť zvuk'"
        @click="toggleSound"
      >
        {{ soundOn ? '🔊' : '🔇' }}
      </button>
      <AppIcon name="crown" :size="40" class="hero-crown" />
      <h1 class="view-title">{{ headline }}</h1>
      <p class="muted small">
        {{ dateLabel }}
        <template v-if="game.mode === 'solo'"> · {{ getDifficulty(game.difficulty).name }}</template>
        <template v-if="game.animals"> · so zvieratami</template>
      </p>

      <ol class="podium">
        <li v-for="r in rows" :key="r.id" :class="`place-${r.place}`" :style="{ '--player': r.player.color }">
          <span class="place">{{ r.place }}.</span>
          <span class="player-dot" :style="{ background: r.player.color }"></span>
          <span class="standing-name">{{ r.player.name }}</span>
          <span class="standing-total">{{ r.total }}</span>
        </li>
      </ol>
    </div>

    <div class="card">
      <h3 class="section-label">Rozpis bodov</h3>
      <div class="table-scroll">
        <table class="score-table">
          <thead>
            <tr>
              <th scope="col">Hráč</th>
              <th v-for="c in columns" :key="c.id" scope="col" :title="c.name">
                <AppIcon :name="c.icon" :size="18" />
                <span class="th-label">{{ c.short }}</span>
              </th>
              <th scope="col">Spolu</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in rows" :key="r.id">
              <th scope="row">
                <span class="player-dot" :style="{ background: r.player.color }"></span>
                {{ r.player.name }}
              </th>
              <td v-for="c in columns" :key="c.id">{{ cell(r, c.id) }}</td>
              <td class="total">{{ r.total }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="btn-row">
      <button class="btn btn-primary" type="button" @click="playAgain">Nová hra s rovnakými hráčmi</button>
      <button v-if="!ostaraWon" class="btn" type="button" @click="celebrate">Osláviť znova ✨</button>
      <RouterLink class="btn" :to="{ name: 'history' }">História</RouterLink>
    </div>
  </section>

  <section v-else class="view">
    <div class="card">
      <h1 class="view-title">Hra sa nenašla</h1>
      <p class="muted">Možno bola zmazaná z histórie.</p>
      <RouterLink class="btn" to="/">Nová hra</RouterLink>
    </div>
  </section>
</template>
