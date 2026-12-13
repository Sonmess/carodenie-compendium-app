<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore, playerOptions } from '../stores/game.js'
import { useHistoryStore } from '../stores/history.js'
import { activeCategories, getDifficulty } from '../data/scoring.js'
import { SOLO_ROUNDS, SOLO_STAGE_LENGTH, soloStage } from '../data/setup.js'
import ScoreInput from '../components/ScoreInput.vue'
import AppIcon from '../components/AppIcon.vue'
import { unlockAudio } from '../celebration.js'

const router = useRouter()
const game = useGameStore()
const history = useHistoryStore()
const g = computed(() => game.current)

const order = computed(() => game.turnOrder)
// Start with the first human player (in solo, Ostara moves first but you score first).
const selectedId = ref((order.value.find((p) => !p.isOstara) ?? order.value[0])?.id)
const selected = computed(() => g.value.players.find((p) => p.id === selectedId.value) ?? g.value.players[0])
const categories = computed(() => activeCategories(playerOptions(g.value, selected.value)))
const resultById = computed(() => Object.fromEntries(game.results.map((r) => [r.id, r])))

const selectedIndex = computed(() => order.value.findIndex((p) => p.id === selected.value.id))
function step(delta) {
  const list = order.value
  selectedId.value = list[(selectedIndex.value + delta + list.length) % list.length].id
}

const standings = computed(() =>
  [...game.results]
    .sort((a, b) => a.place - b.place)
    .map((r) => ({ ...r, player: g.value.players.find((p) => p.id === r.id) })),
)

const stage = computed(() => soloStage(g.value.round ?? 1))
const roundInStage = computed(() => ((g.value.round - 1) % SOLO_STAGE_LENGTH) + 1)
const shuffleNow = computed(() => g.value.round > 1 && roundInStage.value === 1)

function finish() {
  // Unlock audio while we still have the user's tap, so the results screen can play the fanfare.
  unlockAudio()
  if (!confirm('Ukončiť hru a uložiť výsledky do histórie?')) return
  const finished = game.finishGame()
  history.add(finished)
  router.replace({ name: 'results', params: { id: finished.id }, state: { celebrate: true } })
}
</script>

<template>
  <section v-if="g" class="view">
    <div v-if="g.mode === 'solo'" class="card round-tracker">
      <div class="round-head">
        <div>
          <div class="section-label">Kolo</div>
          <div class="round-number">{{ g.round }}<span class="muted"> / {{ SOLO_ROUNDS }}</span></div>
        </div>
        <div class="round-stage">
          Etapa {{ stage }} / 3
          <div class="pips" aria-hidden="true">
            <span v-for="n in SOLO_STAGE_LENGTH" :key="n" :class="{ on: n <= roundInStage }"></span>
          </div>
        </div>
        <div class="round-btns">
          <button class="step-btn" type="button" aria-label="Predchádzajúce kolo" :disabled="g.round <= 1" @click="game.setRound(g.round - 1)">
            <AppIcon name="minus" />
          </button>
          <button class="step-btn" type="button" aria-label="Ďalšie kolo" :disabled="g.round >= SOLO_ROUNDS" @click="game.setRound(g.round + 1)">
            <AppIcon name="plus" />
          </button>
        </div>
      </div>
      <p v-if="shuffleNow" class="notice small">Nová etapa: zamiešaj všetky Ostarine žetóny a vytvor nový stĺpik.</p>
      <p v-else-if="g.round === SOLO_ROUNDS" class="notice small">Posledné kolo! Potom spočítajte body.</p>
    </div>

    <div class="card">
      <div class="score-title-row">
        <h1 class="view-title">Zápis bodov</h1>
        <RouterLink class="text-link small" :to="{ name: 'setup' }">Príprava</RouterLink>
      </div>
      <p class="muted small">
        Body zapisujte na konci hry.
        <template v-if="g.mode === 'solo'">
          Sólo hra končí po 15. kole. Obtiažnosť: {{ getDifficulty(g.difficulty).name }}.
        </template>
        <template v-else>
          Keď niekto získa predposledný cieľ alebo sa minie balíček, dohrajte aktuálne kolo a ešte jedno ďalšie.
        </template>
      </p>

      <div class="player-tabs" role="tablist" aria-label="Hráči">
        <button
          v-for="p in order"
          :key="p.id"
          type="button"
          role="tab"
          :aria-selected="p.id === selected.id"
          class="player-tab"
          :class="{ selected: p.id === selected.id }"
          :style="{ '--player': p.color }"
          @click="selectedId = p.id"
        >
          <span class="player-dot" :style="{ background: p.color }"></span>
          <span class="player-tab-name">{{ p.name }}</span>
          <span class="player-tab-total">{{ resultById[p.id]?.total ?? 0 }}</span>
        </button>
      </div>

      <div class="player-panel" role="tabpanel" :style="{ '--player': selected.color }">
        <div class="player-panel-head">
          <button class="step-btn" type="button" aria-label="Predchádzajúci hráč" @click="step(-1)">
            <AppIcon name="arrow-left" />
          </button>
          <div class="player-panel-name">
            {{ selected.name }}
            <span v-if="selected.isOstara" class="muted small">(nástroje nebodujú)</span>
          </div>
          <button class="step-btn" type="button" aria-label="Ďalší hráč" @click="step(1)">
            <AppIcon name="arrow-right" />
          </button>
        </div>

        <ScoreInput
          v-for="c in categories"
          :key="`${selected.id}-${c.id}`"
          :category="c"
          :model-value="g.scores[selected.id]?.[c.id] ?? 0"
          :cards="game.cardsOf(selected.id, c.id)"
          @update:model-value="game.setScore(selected.id, c.id, $event)"
          @update:cards="game.setCards(selected.id, c.id, $event)"
        />

        <div class="player-total">
          Spolu <strong>{{ resultById[selected.id]?.total ?? 0 }}</strong> b
        </div>
      </div>
    </div>

    <div class="card">
      <h3 class="section-label">Priebežné poradie</h3>
      <ol class="standings">
        <li v-for="r in standings" :key="r.id" :style="{ '--player': r.player.color }">
          <span class="place">{{ r.place }}.</span>
          <span class="player-dot" :style="{ background: r.player.color }"></span>
          <span class="standing-name">{{ r.player.name }}</span>
          <span class="standing-total">{{ r.total }}</span>
        </li>
      </ol>
    </div>

    <button class="btn btn-primary btn-block" type="button" @click="finish">
      <AppIcon name="crown" /> Vyhodnotiť a uložiť hru
    </button>
  </section>
</template>
