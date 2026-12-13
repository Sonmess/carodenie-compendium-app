<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useGameStore } from './stores/game.js'
import AppIcon from './components/AppIcon.vue'

const route = useRoute()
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
  <header class="app-header">
    <RouterLink to="/" class="brand" aria-label="Čarodenie – úvod">
      <img :src="logo" alt="" width="34" height="34" />
      <span class="brand-title">Čarodenie</span>
      <span class="brand-sub">compendium</span>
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
