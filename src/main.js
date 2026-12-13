import { createApp } from 'vue'
// Imported first so the install prompt event is captured as early as possible.
import './install.js'
import { createPinia } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import { useGameStore } from './stores/game.js'
import '@fontsource/almendra/400.css'
import '@fontsource/almendra/700.css'
import './style.css'

import NewGameView from './views/NewGameView.vue'
import SetupView from './views/SetupView.vue'
import ScoreView from './views/ScoreView.vue'
import ResultsView from './views/ResultsView.vue'
import RulesView from './views/RulesView.vue'
import HistoryView from './views/HistoryView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'new', component: NewGameView, alias: '/hra', meta: { tab: 'game' } },
    { path: '/priprava', name: 'setup', component: SetupView, meta: { tab: 'game', needsGame: true } },
    { path: '/body', name: 'score', component: ScoreView, meta: { tab: 'game', needsGame: true } },
    { path: '/vysledky/:id', name: 'results', component: ResultsView, meta: { tab: 'game' } },
    { path: '/pravidla', name: 'rules', component: RulesView, meta: { tab: 'rules' } },
    { path: '/historia', name: 'history', component: HistoryView, meta: { tab: 'history' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    return saved ?? { top: 0 }
  },
})

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)

// Screens of a running game make no sense without one.
router.beforeEach((to) => {
  if (!to.meta.needsGame) return true
  return useGameStore(pinia).current ? true : { name: 'new' }
})

app.use(router)
app.mount('#app')
