<script setup>
// Small hand-drawn style icon set (stroke icons, currentColor).
defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 20 },
})
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="app-icon"
  >
    <template v-if="name === 'cauldron'">
      <path d="M4 10h16" />
      <path d="M5 10c0 5 3 8 7 8s7-3 7-8" />
      <path d="M7 18l-1 3M17 18l1 3" />
      <circle cx="9" cy="6" r="1.4" />
      <circle cx="14" cy="4" r="1" />
      <circle cx="13" cy="7.5" r="0.8" />
    </template>
    <template v-else-if="name === 'hat'">
      <path d="M3 19c3 1.5 15 1.5 18 0" />
      <path d="M6 18.5L11 4c.4-1 1.6-.9 2 .1l1.2 3.4L18 18.5" />
      <path d="M8.2 13.5c2.5.8 5.1.8 7.6 0" />
    </template>
    <template v-else-if="name === 'tool'">
      <circle cx="12" cy="9" r="5" />
      <path d="M8.5 13.5L7 20h10l-1.5-6.5" />
      <path d="M10 7.5c.6-.8 1.4-1.2 2.4-1.2" />
    </template>
    <template v-else-if="name === 'token'">
      <path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5z" />
      <path d="M12 7l1.5 3.1 3.4.5-2.45 2.4.6 3.4L12 14.8 8.95 16.4l.6-3.4L7.1 10.6l3.4-.5z" />
    </template>
    <template v-else-if="name === 'drop'">
      <path d="M12 3c3 4 6 7.2 6 10.5a6 6 0 0 1-12 0C6 10.2 9 7 12 3z" />
      <path d="M9.5 14a2.6 2.6 0 0 0 2.5 2.6" />
    </template>
    <template v-else-if="name === 'cat'">
      <path d="M5 20c0-4 1-7 3-9" />
      <path d="M8 11l-1-6 3.5 3h3L17 5l-1 6" />
      <path d="M16 11c2 2 3 5 3 9" />
      <path d="M5 20h14" />
      <circle cx="10.3" cy="12.5" r=".6" fill="currentColor" />
      <circle cx="13.7" cy="12.5" r=".6" fill="currentColor" />
    </template>
    <template v-else-if="name === 'book'">
      <path d="M4 5.5C6.5 4 9.5 4 12 5.5v14C9.5 18 6.5 18 4 19.5z" />
      <path d="M20 5.5C17.5 4 14.5 4 12 5.5v14c2.5-1.5 5.5-1.5 8 0z" />
    </template>
    <template v-else-if="name === 'scroll'">
      <path d="M7 4h11a2 2 0 0 1 0 4h-1v10a2 2 0 0 1-2 2H6a2 2 0 0 1 0-4h1z" />
      <path d="M7 16V4M10 9h4M10 12h4" />
    </template>
    <template v-else-if="name === 'dice'">
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <circle cx="9" cy="9" r="1" fill="currentColor" />
      <circle cx="15" cy="15" r="1" fill="currentColor" />
      <circle cx="15" cy="9" r="1" fill="currentColor" />
      <circle cx="9" cy="15" r="1" fill="currentColor" />
    </template>
    <template v-else-if="name === 'crown'">
      <path d="M4 18h16l1-10-5 4-4-7-4 7-5-4z" />
    </template>
    <template v-else-if="name === 'plus'">
      <path d="M12 5v14M5 12h14" />
    </template>
    <template v-else-if="name === 'minus'">
      <path d="M5 12h14" />
    </template>
    <template v-else-if="name === 'check'">
      <path d="M5 12.5l4.5 4.5L19 7" />
    </template>
    <template v-else-if="name === 'trash'">
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
    </template>
    <template v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-4.2-4.2" />
    </template>
    <template v-else-if="name === 'arrow-left'">
      <path d="M15 5l-7 7 7 7" />
    </template>
    <template v-else-if="name === 'arrow-right'">
      <path d="M9 5l7 7-7 7" />
    </template>
    <template v-else-if="name === 'cat-black'">
      <path d="M6 20c0-5 1.5-8 3-9.5L8 4l3.5 3.5h1L16 4l-1 6.5c1.5 1.5 3 4.5 3 9.5z" fill="currentColor" />
    </template>
  </svg>
</template>
