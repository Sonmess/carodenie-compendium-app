<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useGameStore } from './stores/game.js'
import AppIcon from './components/AppIcon.vue'
import IntroScreen from './components/IntroScreen.vue'

const route = useRoute()

// The welcome screen is shown once each time the app is opened (per browser session).
const INTRO_KEY = 'carodenie:intro-seen'
// Deep links (e.g. home-screen shortcuts to #/pravidla) skip it.
const openedAtRoot = ['', '#', '#/'].includes(window.location.hash)
const showIntro = ref(openedAtRoot && sessionStorage.getItem(INTRO_KEY) !== '1')
function enterApp() {
  sessionStorage.setItem(INTRO_KEY, '1')
  showIntro.value = false
}
const logo = import.meta.env.BASE_URL + 'favicon.svg'
const game = useGameStore()

const gameLink = computed(() => {
  if (!game.current) return { name: 'new' }
  return { name: 'score' }
})

const tabs = computed(() => [
  { id: 'game', label: 'Hra', icon: 'cauldron', to: gameLink.value },
  { id: 'rules', label: 'Pravidlá', icon: 'book', to: { name: 'rules' } },
  { id: 'history', label: 'História', icon: 'scroll', to: { name: 'history' } },
])
</script>

<template>
  <IntroScreen v-if="showIntro" @enter="enterApp" />

  <header class="app-header">
    <RouterLink to="/" class="brand" aria-label="Čarodenie – úvod">
      <img :src="logo" alt="" width="34" height="34" />
      <span class="brand-title">Čarodenie</span>
    </RouterLink>
  </header>

  <main class="app-main">
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" :key="$route.name" />
      </Transition>
    </RouterView>
  </main>

  <nav class="tabbar" aria-label="Hlavná navigácia">
    <RouterLink
      v-for="tab in tabs"
      :key="tab.id"
      :to="tab.to"
      class="tab"
      :class="{ active: route.meta.tab === tab.id }"
      :aria-current="route.meta.tab === tab.id ? 'page' : undefined"
    >
      <AppIcon :name="tab.icon" :size="24" />
      <span>{{ tab.label }}</span>
      <span v-if="tab.id === 'game' && game.current" class="tab-dot" aria-label="rozohraná hra"></span>
    </RouterLink>
  </nav>
</template>
