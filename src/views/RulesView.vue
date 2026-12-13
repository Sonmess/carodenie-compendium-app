<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { RULES, RULES_PDF_URL, RULES_VIDEO_URL, plainText, normalize } from '../data/rules.js'
import AppIcon from '../components/AppIcon.vue'

const route = useRoute()
const query = ref('')

const indexed = RULES.map((r) => ({ ...r, search: normalize(`${r.title} ${plainText(r.body)}`) }))

const needle = computed(() => normalize(query.value.trim()))

const visible = computed(() => (needle.value ? indexed.filter((r) => r.search.includes(needle.value)) : indexed))

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch])
}

/**
 * Wrap matches in <mark>, ignoring case and diacritics. Only text between
 * tags is touched. Normalizing NFC Slovak text keeps one char per char, so
 * indices of the normalized string map onto the original.
 */
function highlight(html) {
  const n = needle.value
  if (!n) return html
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<')) return part
      const norm = normalize(part)
      if (norm.length !== part.length) return part
      let out = ''
      let from = 0
      let at = norm.indexOf(n)
      while (at !== -1) {
        out += part.slice(from, at) + '<mark>' + part.slice(at, at + n.length) + '</mark>'
        from = at + n.length
        at = norm.indexOf(n, from)
      }
      return out + part.slice(from)
    })
    .join('')
}

function titleHtml(title) {
  return highlight(escapeHtml(title))
}

function scrollToRule(id) {
  const el = document.getElementById(`rule-${id}`)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  el.classList.add('pulse')
  setTimeout(() => el.classList.remove('pulse'), 1200)
}

function jump(id) {
  query.value = ''
  nextTick(() => scrollToRule(id))
}

// Links inside rule bodies use "#id"; the hash router must not see them.
function onBodyClick(e) {
  const a = e.target.closest('a[href^="#"]')
  if (!a) return
  e.preventDefault()
  jump(a.getAttribute('href').slice(1))
}

onMounted(() => {
  if (route.hash) nextTick(() => scrollToRule(route.hash.slice(1)))
})
</script>

<template>
  <section class="view">
    <div class="card">
      <h1 class="view-title">Pravidlá</h1>
      <label class="search">
        <AppIcon name="search" />
        <input v-model="query" type="search" placeholder="Hľadať v pravidlách…" aria-label="Hľadať v pravidlách" />
      </label>
      <nav v-if="!needle" class="toc" aria-label="Obsah pravidiel">
        <button v-for="r in RULES" :key="r.id" type="button" class="toc-chip" @click="jump(r.id)">{{ r.title }}</button>
      </nav>
      <p v-else class="muted small">
        {{ visible.length ? `Nájdené v ${visible.length} ${visible.length === 1 ? 'sekcii' : 'sekciách'}.` : 'Nič sa nenašlo.' }}
      </p>
    </div>

    <article v-for="r in visible" :id="`rule-${r.id}`" :key="r.id" class="card rule">
      <h2 v-html="titleHtml(r.title)"></h2>
      <div class="rule-body" @click="onBodyClick" v-html="highlight(r.body)"></div>
    </article>

    <div class="card source-card">
      <p class="small">
        Toto je stručné zhrnutie. Pri nejasnostiach platia oficiálne pravidlá vydavateľstva ALBI.
      </p>
      <div class="btn-row">
        <a class="btn" :href="RULES_PDF_URL" target="_blank" rel="noopener">Oficiálne pravidlá (PDF)</a>
        <a class="btn btn-ghost" :href="RULES_VIDEO_URL" target="_blank" rel="noopener">Video návod</a>
      </div>
    </div>
  </section>
</template>
