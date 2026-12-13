<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/game.js'
import { getDifficulty } from '../data/scoring.js'
import { multiplayerSteps, soloSteps, randomIndex } from '../data/setup.js'
import AppIcon from '../components/AppIcon.vue'

const router = useRouter()
const game = useGameStore()
const g = computed(() => game.current)

const firstPlayer = computed(() => g.value.players.find((p) => p.id === g.value.firstPlayerId) ?? null)

const steps = computed(() =>
  g.value.mode === 'solo'
    ? soloSteps({ animals: g.value.animals, difficulty: getDifficulty(g.value.difficulty) })
    : multiplayerSteps({
        playerCount: g.value.players.length,
        animals: g.value.animals,
        longGame: g.value.longGame,
        firstPlayer: firstPlayer.value?.name,
      }),
)

const done = ref({})

// Draw animation: a highlight jumps between players and slows down.
const spinning = ref(false)
const highlightId = ref(null)

function draw() {
  if (spinning.value) return
  const players = g.value.players.filter((p) => !p.isOstara)
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion || players.length < 2) {
    game.drawFirstPlayer()
    return
  }
  spinning.value = true
  let i = randomIndex(players.length)
  let delay = 60
  const tick = () => {
    highlightId.value = players[i % players.length].id
    i++
    delay *= 1.18
    if (delay < 420) setTimeout(tick, delay)
    else {
      const pick = game.drawFirstPlayer()
      highlightId.value = pick.id
      spinning.value = false
    }
  }
  tick()
}

function choose(p) {
  if (!spinning.value && !p.isOstara) game.setFirstPlayer(p.id)
}
</script>

<template>
  <section v-if="g" class="view">
    <div class="card">
      <h1 class="view-title">Príprava hry</h1>

      <template v-if="g.mode === 'multi'">
        <h3 class="section-label">Kto začína?</h3>
        <p class="muted small">
          Podľa pravidiel ten, kto naposledy videl <strong>čiernu mačku</strong>. Ťukni na hráča, alebo nechaj losovať.
        </p>
        <div class="player-pick">
          <button
            v-for="p in g.players"
            :key="p.id"
            type="button"
            class="player-chip"
            :class="{
              selected: !spinning && p.id === g.firstPlayerId,
              flash: spinning && p.id === highlightId,
            }"
            :style="{ '--player': p.color }"
            @click="choose(p)"
          >
            <span class="player-dot" :style="{ background: p.color }"></span>
            {{ p.name }}
            <AppIcon v-if="!spinning && p.id === g.firstPlayerId" name="cat-black" :size="18" />
          </button>
        </div>
        <button class="btn btn-block" type="button" :disabled="spinning" @click="draw">
          <AppIcon name="dice" /> {{ spinning ? 'Losujem…' : 'Vylosovať prvého hráča' }}
        </button>
      </template>

      <div v-else class="solo-banner">
        <AppIcon name="hat" :size="28" />
        <div>
          <strong>Sólo proti Ostare</strong>
          <div class="muted small">Obtiažnosť: {{ getDifficulty(g.difficulty).name }} · Ostara hrá prvá</div>
        </div>
      </div>
    </div>

    <div class="card">
      <h3 class="section-label">Postup prípravy</h3>
      <ol class="checklist">
        <li v-for="(step, i) in steps" :key="step.title" :class="{ done: done[i], highlight: step.highlight }">
          <label>
            <input v-model="done[i]" type="checkbox" />
            <span class="check-box"><AppIcon name="check" :size="16" /></span>
            <span>
              <strong>{{ step.title }}</strong>
              <span class="step-text">{{ step.text }}</span>
            </span>
          </label>
        </li>
      </ol>
      <p class="center"><RouterLink class="text-link small" :to="{ name: 'rules', hash: '#priprava' }">Celá príprava v pravidlách</RouterLink></p>
    </div>

    <button class="btn btn-primary btn-block" type="button" @click="router.push({ name: 'score' })">
      Hráme! Na zápis bodov <AppIcon name="arrow-right" />
    </button>
  </section>
</template>
