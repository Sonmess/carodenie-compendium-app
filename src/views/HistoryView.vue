<script setup>
import { ref, computed } from 'vue'
import { useHistoryStore } from '../stores/history.js'
import { getDifficulty } from '../data/scoring.js'
import AppIcon from '../components/AppIcon.vue'

const history = useHistoryStore()
const fileInput = ref(null)
const message = ref('')

const games = computed(() =>
  history.games.map((g) => {
    const rows = [...g.results]
      .sort((a, b) => a.place - b.place)
      .map((r) => ({ ...r, player: g.players.find((p) => p.id === r.id) }))
    return {
      ...g,
      rows,
      winners: rows.filter((r) => r.place === 1).map((r) => r.player.name),
      date: new Date(g.finishedAt).toLocaleDateString('sk-SK', { day: 'numeric', month: 'short', year: 'numeric' }),
    }
  }),
)

const gamesLabel = computed(() => {
  const n = games.value.length
  return n === 1 ? 'odohraná hra' : n >= 2 && n <= 4 ? 'odohrané hry' : 'odohraných hier'
})

const players = computed(() => history.stats.filter((s) => !s.isOstara))
const ostara = computed(() => history.stats.find((s) => s.isOstara))

function remove(g) {
  if (confirm(`Zmazať hru z ${g.date}? Túto akciu nejde vrátiť.`)) history.remove(g.id)
}

function exportFile() {
  const blob = new Blob([history.exportJson()], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `carodenie-historia-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

async function importFile(e) {
  const file = e.target.files?.[0]
  if (!file) return
  try {
    const added = history.importJson(await file.text())
    message.value = added ? `Pridaných hier: ${added}.` : 'Žiadne nové hry – všetky už v histórii sú.'
  } catch (err) {
    message.value = `Import zlyhal: ${err.message}`
  }
  e.target.value = ''
}
</script>

<template>
  <section class="view">
    <div class="card">
      <h1 class="view-title">História</h1>
      <p v-if="!games.length" class="muted">Zatiaľ žiadne odohrané hry. Po vyhodnotení sa hra uloží sem.</p>

      <template v-else>
        <div class="stat-tiles">
          <div class="stat-tile">
            <div class="stat-value">{{ games.length }}</div>
            <div class="stat-label">{{ gamesLabel }}</div>
          </div>
          <div v-if="history.bestGame" class="stat-tile">
            <div class="stat-value">{{ history.bestGame.total }}</div>
            <div class="stat-label">rekord · {{ history.bestGame.name }}</div>
          </div>
        </div>

        <h3 class="section-label">Hráči</h3>
        <div class="table-scroll">
          <table class="score-table stats-table">
            <thead>
              <tr>
                <th scope="col">Meno</th>
                <th scope="col">Hry</th>
                <th scope="col">Výhry</th>
                <th scope="col">Priemer</th>
                <th scope="col">Najviac</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="s in players" :key="s.name">
                <th scope="row">{{ s.name }}</th>
                <td>{{ s.games }}</td>
                <td>{{ s.wins }}</td>
                <td>{{ s.average }}</td>
                <td>{{ s.best }}</td>
              </tr>
              <tr v-if="ostara" class="ostara-row">
                <th scope="row">Ostara</th>
                <td>{{ ostara.games }}</td>
                <td>{{ ostara.wins }}</td>
                <td>{{ ostara.average }}</td>
                <td>{{ ostara.best }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </div>

    <article v-for="g in games" :key="g.id" class="card game-entry">
      <div class="game-entry-head">
        <RouterLink :to="{ name: 'results', params: { id: g.id } }" class="game-entry-link">
          <span class="game-date">{{ g.date }}</span>
          <span class="muted small">
            {{ g.mode === 'solo' ? `Sólo · ${getDifficulty(g.difficulty).name}` : `${g.players.length} ${g.players.length >= 5 ? 'hráčov' : 'hráči'}` }}
            <template v-if="g.animals"> · zvieratá</template>
          </span>
        </RouterLink>
        <button class="icon-btn" type="button" :aria-label="`Zmazať hru z ${g.date}`" @click="remove(g)">
          <AppIcon name="trash" :size="18" />
        </button>
      </div>
      <ol class="mini-standings">
        <li v-for="r in g.rows" :key="r.id" :class="{ winner: r.place === 1 }">
          <AppIcon v-if="r.place === 1" name="crown" :size="14" />
          <span class="player-dot" :style="{ background: r.player.color }"></span>
          {{ r.player.name }} <strong>{{ r.total }}</strong>
        </li>
      </ol>
    </article>

    <div class="card">
      <h3 class="section-label">Záloha</h3>
      <p class="muted small">História je uložená len v tomto prehliadači. Zálohu si môžeš stiahnuť a nahrať na inom zariadení.</p>
      <div class="btn-row">
        <button class="btn" type="button" :disabled="!games.length" @click="exportFile">Stiahnuť zálohu</button>
        <button class="btn btn-ghost" type="button" @click="fileInput.click()">Nahrať zálohu</button>
        <input ref="fileInput" type="file" accept="application/json,.json" hidden @change="importFile" />
      </div>
      <p v-if="message" class="notice small" role="status">{{ message }}</p>
    </div>
  </section>
</template>
