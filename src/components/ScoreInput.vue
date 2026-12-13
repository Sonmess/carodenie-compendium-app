<script setup>
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { categoryPoints } from '../data/scoring.js'

const props = defineProps({
  category: { type: Object, required: true },
  modelValue: { type: Number, default: 0 },
})
const emit = defineEmits(['update:modelValue'])

const value = computed(() => props.modelValue ?? 0)
const points = computed(() => categoryPoints(props.category, value.value))
const max = computed(() =>
  props.category.type === 'distinct' ? props.category.scale.length - 1 : props.category.max ?? 99,
)

function set(v) {
  const n = Math.trunc(Number(v))
  emit('update:modelValue', Number.isFinite(n) ? Math.min(max.value, Math.max(0, n)) : 0)
}

function onInput(e) {
  set(e.target.value === '' ? 0 : e.target.value)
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
