<script setup>
import { ref, computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { categoryPoints } from '../data/scoring.js'

const props = defineProps({
  category: { type: Object, required: true },
  modelValue: { type: Number, default: 0 },
  /** Per-card values, for categories that support card-by-card entry. */
  cards: { type: Array, default: () => [] },
})
const emit = defineEmits(['update:modelValue', 'update:cards'])

const CARD_VALUES = Array.from({ length: 12 }, (_, i) => i + 1)

const value = computed(() => props.modelValue ?? 0)
const points = computed(() => categoryPoints(props.category, value.value))
const max = computed(() =>
  props.category.type === 'distinct' ? props.category.scale.length - 1 : props.category.max ?? 99,
)

// Card mode is the default for card categories, unless a total was typed in directly.
const mode = ref(props.category.cards && (props.cards.length > 0 || value.value === 0) ? 'cards' : 'sum')

function set(v) {
  const n = Math.trunc(Number(v))
  emit('update:modelValue', Number.isFinite(n) ? Math.min(max.value, Math.max(0, n)) : 0)
}

function onInput(e) {
  set(e.target.value === '' ? 0 : e.target.value)
}

function addCard(v) {
  emit('update:cards', [...props.cards, v])
}

function removeCard(index) {
  emit('update:cards', props.cards.filter((_, i) => i !== index))
}

function switchMode(next) {
  if (next === mode.value) return
  // Keep a typed total as the first "card" so nothing gets lost.
  if (next === 'cards' && props.cards.length === 0 && value.value > 0) emit('update:cards', [value.value])
  mode.value = next
}
</script>

<template>
  <div class="score-input" :class="`type-${category.type}`">
    <div class="score-input-head">
      <span class="cat-icon"><AppIcon :name="category.icon" :size="22" /></span>
      <div class="cat-text">
        <div class="cat-name">{{ category.name }}</div>
        <div class="cat-hint">{{ category.hint }}</div>
      </div>
      <div class="cat-points" :aria-label="`${points} bodov`">{{ points }}</div>
    </div>

    <div v-if="category.cards" class="mode-switch" role="radiogroup" :aria-label="`Spôsob zadania: ${category.name}`">
      <button type="button" role="radio" :aria-checked="mode === 'cards'" :class="{ selected: mode === 'cards' }" @click="switchMode('cards')">
        Po kartách
      </button>
      <button type="button" role="radio" :aria-checked="mode === 'sum'" :class="{ selected: mode === 'sum' }" @click="switchMode('sum')">
        Súčet
      </button>
    </div>

    <div v-if="category.type === 'distinct'" class="distinct-picker" role="radiogroup" :aria-label="category.name">
      <button
        v-for="(pts, count) in category.scale"
        :key="count"
        type="button"
        role="radio"
        :aria-checked="value === count"
        class="distinct-option"
        :class="{ selected: value === count }"
        @click="set(count)"
      >
        <span class="distinct-count">{{ count }}</span>
        <span class="distinct-pts">{{ pts }} b</span>
      </button>
    </div>

    <div v-else-if="mode === 'cards'" class="card-entry">
      <div class="card-sum" aria-live="polite">
        <template v-if="cards.length">
          <template v-for="(v, i) in cards" :key="i">
            <span v-if="i > 0" class="card-plus" aria-hidden="true">+</span>
            <button type="button" class="card-chip" :aria-label="`Odobrať kartu za ${v} b`" @click="removeCard(i)">
              {{ v }}
            </button>
          </template>
          <span class="card-equals">= {{ value }}</span>
        </template>
        <span v-else class="card-empty">Ťukni hodnotu každej karty, appka ich sčíta.</span>
      </div>
      <div class="card-keypad" :aria-label="`Pridať kartu: ${category.name}`">
        <button v-for="v in CARD_VALUES" :key="v" type="button" class="card-key" :aria-label="`Pridať kartu za ${v} b`" @click="addCard(v)">
          {{ v }}
        </button>
      </div>
      <p v-if="cards.length" class="card-tip">Ťuknutím na číslo v súčte ho odoberieš.</p>
    </div>

    <div v-else class="stepper">
      <button type="button" class="step-btn" aria-label="Uber bod" :disabled="value <= 0" @click="set(value - 1)">
        <AppIcon name="minus" />
      </button>
      <input
        class="step-value"
        type="number"
        inputmode="numeric"
        min="0"
        :max="max"
        :value="value"
        :aria-label="category.name"
        @focus="$event.target.select()"
        @input="onInput"
      />
      <button type="button" class="step-btn" aria-label="Pridaj bod" :disabled="value >= max" @click="set(value + 1)">
        <AppIcon name="plus" />
      </button>
    </div>
  </div>
</template>
