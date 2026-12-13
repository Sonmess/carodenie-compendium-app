<script setup>
import { computed } from 'vue'
import { install, promptInstall, dismissInstall } from '../install.js'

const icon = import.meta.env.BASE_URL + 'pwa-192x192.png'

const mode = computed(() => {
  if (install.installed || install.dismissed) return null
  if (install.deferred) return 'prompt'
  if (install.isIOS) return install.isIOSSafari ? 'ios' : 'ios-other'
  return null
})
</script>

<template>
  <div v-if="mode" class="card install-card" role="region" aria-label="Inštalácia appky">
    <button class="install-close" type="button" aria-label="Skryť" @click="dismissInstall">×</button>
    <img class="install-icon" :src="icon" alt="" width="48" height="48" />
    <div class="install-body">
      <strong>Čarodenie ako appka</strong>

      <template v-if="mode === 'prompt'">
        <p class="small muted">Pridaj si ju na plochu – spustíš ju jedným ťuknutím a funguje aj bez internetu.</p>
        <button class="btn btn-primary btn-small" type="button" @click="promptInstall">Nainštalovať</button>
      </template>

      <template v-else-if="mode === 'ios'">
        <p class="small muted">Pridaj si ju na plochu, funguje aj bez internetu:</p>
        <ol class="install-steps small">
          <li>
            Ťukni na
            <svg class="share-icon" viewBox="0 0 24 24" width="18" height="18" aria-label="Zdieľať" role="img">
              <path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
            <strong>Zdieľať</strong> v Safari.
          </li>
          <li>Vyber <strong>Pridať na plochu</strong> a potvrď <strong>Pridať</strong>.</li>
        </ol>
      </template>

      <p v-else class="small muted">
        Otvor túto stránku v <strong>Safari</strong>, ťukni na Zdieľať a vyber <strong>Pridať na plochu</strong>.
      </p>
    </div>
  </div>
</template>

<style scoped>
.install-card {
  position: relative;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding-right: 36px;
}
.install-icon {
  flex: none;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}
.install-body p {
  margin: 4px 0 8px;
}
.install-steps {
  margin: 4px 0 0;
  padding-left: 18px;
}
.install-steps li + li {
  margin-top: 4px;
}
.share-icon {
  vertical-align: -3px;
  color: #2f6fe0;
}
.install-close {
  position: absolute;
  top: 6px;
  right: 8px;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 1.4rem;
  line-height: 1;
  cursor: pointer;
  opacity: 0.6;
}
.install-close:hover {
  opacity: 1;
}
</style>
