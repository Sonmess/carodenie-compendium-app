<script setup>
// Full-screen welcome screen with the box art, floating sparkles and an "enter" call to action.
// The art is read from public/intro.jpg; without it, an illustrated night scene is shown instead.
import { ref, onMounted } from 'vue'

const emit = defineEmits(['enter'])

const art = import.meta.env.BASE_URL + 'intro.jpg'
const hasArt = ref(true)
const leaving = ref(false)
const ready = ref(false)

// Sparkles with fixed pseudo-random positions so they don't jump on re-render.
const sparkles = Array.from({ length: 28 }, (_, i) => {
  const r = (n) => ((Math.sin(i * 97.13 + n * 13.7) + 1) / 2)
  return {
    left: `${(r(1) * 100).toFixed(1)}%`,
    size: `${(2 + r(2) * 4).toFixed(1)}px`,
    delay: `${(r(3) * 8).toFixed(2)}s`,
    duration: `${(7 + r(4) * 7).toFixed(2)}s`,
    drift: `${((r(5) - 0.5) * 60).toFixed(0)}px`,
  }
})

function enter() {
  if (leaving.value) return
  leaving.value = true
  setTimeout(() => emit('enter'), 650)
}

onMounted(() => setTimeout(() => (ready.value = true), 60))
</script>

<template>
  <div class="intro" :class="{ 'is-ready': ready, 'is-leaving': leaving, 'has-art': hasArt }" role="dialog" aria-label="Úvod">
    <div class="intro-art" :class="{ 'no-art': !hasArt }">
      <template v-if="hasArt">
        <img class="art-backdrop" :src="art" alt="" aria-hidden="true" />
        <img class="art-main" :src="art" alt="Ilustrácia z obalu hry Čarodenie" @error="hasArt = false" />
      </template>
      <svg v-else class="intro-scene" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff6d8" stop-opacity="0.9" />
            <stop offset="100%" stop-color="#fff6d8" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="potGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9be15d" stop-opacity="0.9" />
            <stop offset="100%" stop-color="#9be15d" stop-opacity="0" />
          </linearGradient>
        </defs>
        <circle cx="290" cy="130" r="120" fill="url(#moonGlow)" />
        <circle cx="290" cy="130" r="48" fill="#fbefc6" />
        <g fill="#fff6d8">
          <circle cx="40" cy="60" r="1.4" /><circle cx="120" cy="110" r="1" /><circle cx="70" cy="200" r="1.2" />
          <circle cx="180" cy="40" r="1.1" /><circle cx="210" cy="170" r="0.9" /><circle cx="370" cy="260" r="1.2" />
          <circle cx="30" cy="300" r="1" /><circle cx="150" cy="260" r="1.3" /><circle cx="380" cy="40" r="1" />
        </g>
        <path d="M0 430 L60 360 L110 400 L170 320 L230 390 L290 340 L350 395 L400 350 L400 600 L0 600Z" fill="#241640" />
        <path d="M0 480 Q100 430 200 470 T400 460 L400 600 L0 600Z" fill="#170d2b" />
        <g fill="#0f0820">
          <path d="M40 470 l12 -60 l12 60z M70 480 l16 -80 l16 80z M330 470 l12 -55 l12 55z M355 478 l15 -75 l15 75z" />
        </g>
        <path d="M150 470 Q150 530 200 530 Q250 530 250 470Z" fill="#0f0820" />
        <rect x="140" y="462" width="120" height="12" rx="6" fill="#0f0820" />
      </svg>
    </div>

    <div class="intro-veil"></div>

    <div class="intro-sparkles" aria-hidden="true">
      <span
        v-for="(s, i) in sparkles"
        :key="i"
        :style="{ left: s.left, width: s.size, height: s.size, animationDelay: s.delay, animationDuration: s.duration, '--drift': s.drift }"
      ></span>
    </div>

    <div class="intro-content">
      <div class="intro-heading">
        <p class="intro-kicker">Sprievodca hrou</p>
        <h1 class="intro-title">Čarodenie</h1>
        <p v-if="!hasArt" class="intro-tagline">Zvolaj klan, uvar elixíry a staň sa najmocnejšou čarodejnicou.</p>
      </div>

      <div class="intro-bottom">
        <p v-if="hasArt" class="intro-tagline">Zvolaj klan, uvar elixíry a staň sa najmocnejšou čarodejnicou.</p>
        <button class="intro-cta" type="button" @click="enter">
          <span>Vstúpte do hry</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 100;
  overflow: hidden;
  background: var(--night);
  color: var(--parchment);
  transition: opacity 0.65s ease, transform 0.65s ease, filter 0.65s ease;
}
.intro.is-leaving {
  opacity: 0;
  transform: scale(1.08);
  filter: blur(6px) brightness(1.4);
  pointer-events: none;
}

/* ---- Art ---- */
.intro-art {
  position: absolute;
  inset: 0;
}
.intro-scene {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  display: block;
  transform: scale(1.12);
  animation: art-drift 22s ease-in-out infinite alternate;
}
/* Box art: sharp image on top at full width (capped), blurred copy fills the rest. */
.art-backdrop {
  position: absolute;
  inset: -40px;
  width: calc(100% + 80px);
  height: calc(100% + 80px);
  object-fit: cover;
  filter: blur(28px) brightness(0.45) saturate(1.2);
}
.art-main {
  position: absolute;
  top: 0;
  left: 50%;
  width: min(100%, 560px, calc(78vh * 0.652));
  transform: translateX(-50%) scale(1.04);
  transform-origin: 50% 0;
  display: block;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 72%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 0%, #000 72%, transparent 100%);
  animation: art-breathe 14s ease-in-out infinite alternate;
}
.has-art .intro-veil {
  background:
    radial-gradient(ellipse at 50% 30%, transparent 45%, rgba(26, 16, 48, 0.45) 90%),
    linear-gradient(180deg, transparent 0%, transparent 55%, rgba(26, 16, 48, 0.85) 80%, var(--night) 100%);
}
/* The art has its own title sign, so the text title is only for screen readers. */
.has-art .intro-heading {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
.intro-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-top: auto;
}
.has-art .intro-tagline {
  opacity: 0;
  transition: opacity 1s ease 0.5s;
}
.has-art.is-ready .intro-tagline {
  opacity: 1;
}
.intro-art.no-art {
  background: radial-gradient(circle at 70% 20%, #4a2f7a, #2a1b47 45%, #1a1030 80%);
}
.intro-veil {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 50% 35%, transparent 30%, rgba(26, 16, 48, 0.55) 75%),
    linear-gradient(180deg, rgba(26, 16, 48, 0.55) 0%, rgba(26, 16, 48, 0) 28%, rgba(26, 16, 48, 0) 50%, rgba(26, 16, 48, 0.92) 82%, var(--night) 100%);
}

/* ---- Sparkles ---- */
.intro-sparkles span {
  position: absolute;
  bottom: -10px;
  border-radius: 50%;
  background: radial-gradient(circle, #fff8dc 0%, var(--gold) 45%, transparent 70%);
  box-shadow: 0 0 8px 2px rgba(243, 213, 138, 0.6);
  opacity: 0;
  animation: sparkle-rise linear infinite;
}

/* ---- Content ---- */
.intro-content {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  padding: max(36px, env(safe-area-inset-top)) 24px max(40px, calc(env(safe-area-inset-bottom) + 28px));
}
.intro-heading > * {
  opacity: 0;
  transform: translateY(-12px);
  transition: opacity 1s ease, transform 1s ease;
}
.is-ready .intro-heading > * {
  opacity: 1;
  transform: none;
}
.is-ready .intro-title { transition-delay: 0.25s; }
.is-ready .intro-tagline { transition-delay: 0.5s; }

.intro-kicker {
  margin: 0;
  font-family: var(--font-display);
  letter-spacing: 0.35em;
  text-transform: uppercase;
  font-size: 0.8rem;
  color: var(--gold-soft);
}
.intro-title {
  margin: 4px 0 6px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(3rem, 15vw, 5.5rem);
  line-height: 1;
  background: linear-gradient(180deg, #fff6d8 10%, var(--gold) 55%, #b9832a 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 2px 0 rgba(43, 29, 20, 0.8)) drop-shadow(0 0 18px rgba(232, 184, 74, 0.45));
  animation: title-glow 4s ease-in-out infinite;
}
.intro-tagline {
  margin: 0 auto;
  max-width: 22em;
  font-family: var(--font-display);
  font-size: 1.05rem;
  color: var(--parchment);
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.8);
}

/* ---- Call to action ---- */
.intro-cta {
  position: relative;
  overflow: hidden;
  min-width: 240px;
  padding: 16px 34px;
  border: 2px solid var(--gold-soft);
  border-radius: 999px;
  background: linear-gradient(180deg, #f3d58a, #e8b84a 50%, #c48c2c);
  color: #2b1d14;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.35rem;
  letter-spacing: 0.04em;
  cursor: pointer;
  box-shadow: 0 0 0 0 rgba(232, 184, 74, 0.6), 0 8px 24px rgba(0, 0, 0, 0.5);
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.9s ease 0.9s, transform 0.9s ease 0.9s;
  animation: cta-pulse 2.6s ease-out 2s infinite;
}
.is-ready .intro-cta {
  opacity: 1;
  transform: none;
}
.intro-cta::after {
  content: '';
  position: absolute;
  top: 0;
  left: -60%;
  width: 40%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.65), transparent);
  transform: skewX(-20deg);
  animation: cta-shine 3.2s ease-in-out 2.2s infinite;
}
.intro-cta:active {
  transform: scale(0.97);
}

@keyframes art-breathe {
  from { transform: translateX(-50%) scale(1.04); }
  to { transform: translateX(-50%) scale(1.09); }
}
@keyframes art-drift {
  from { transform: scale(1.12) translate(0, 0); }
  to { transform: scale(1.2) translate(-2%, -2%); }
}
@keyframes sparkle-rise {
  0% { transform: translate(0, 0); opacity: 0; }
  10% { opacity: 1; }
  80% { opacity: 0.8; }
  100% { transform: translate(var(--drift), -105vh); opacity: 0; }
}
@keyframes title-glow {
  0%, 100% { filter: drop-shadow(0 2px 0 rgba(43, 29, 20, 0.8)) drop-shadow(0 0 14px rgba(232, 184, 74, 0.35)); }
  50% { filter: drop-shadow(0 2px 0 rgba(43, 29, 20, 0.8)) drop-shadow(0 0 26px rgba(243, 213, 138, 0.75)); }
}
@keyframes cta-pulse {
  0% { box-shadow: 0 0 0 0 rgba(232, 184, 74, 0.6), 0 8px 24px rgba(0, 0, 0, 0.5); }
  70% { box-shadow: 0 0 0 18px rgba(232, 184, 74, 0), 0 8px 24px rgba(0, 0, 0, 0.5); }
  100% { box-shadow: 0 0 0 0 rgba(232, 184, 74, 0), 0 8px 24px rgba(0, 0, 0, 0.5); }
}
@keyframes cta-shine {
  0%, 60% { left: -60%; }
  100% { left: 130%; }
}

@media (prefers-reduced-motion: reduce) {
  .intro-heading > *,
  .intro-cta,
  .has-art .intro-tagline {
    transition: none;
    opacity: 1;
    transform: none;
  }
  .art-main, .intro-scene, .intro-sparkles span, .intro-title, .intro-cta, .intro-cta::after {
    animation: none;
  }
}
</style>
