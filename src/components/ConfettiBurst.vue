<script setup>
// Full-screen confetti + sparkle stars drawn on a canvas. Call fire() to start a burst.
import { ref, onBeforeUnmount } from 'vue'

const canvas = ref(null)
const COLORS = ['#e8b84a', '#f3d58a', '#b46ee0', '#5a2f8c', '#9be15d', '#e05a5a', '#4f8fe0']

let particles = []
let frame = 0
let running = false

function rand(min, max) {
  return min + Math.random() * (max - min)
}

function spawn(width, height) {
  const list = []
  // Two cannons from the bottom corners plus a shower from the top.
  for (const side of [0, 1]) {
    for (let i = 0; i < 70; i++) {
      list.push({
        x: side ? width + 10 : -10,
        y: height * 0.85,
        vx: (side ? -1 : 1) * rand(4, 11),
        vy: rand(-17, -8),
        size: rand(6, 11),
        color: COLORS[(Math.random() * COLORS.length) | 0],
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.25, 0.25),
        star: Math.random() < 0.18,
        life: 0,
      })
    }
  }
  for (let i = 0; i < 60; i++) {
    list.push({
      x: rand(0, width),
      y: rand(-height * 0.6, -10),
      vx: rand(-1.5, 1.5),
      vy: rand(1, 4),
      size: rand(6, 10),
      color: COLORS[(Math.random() * COLORS.length) | 0],
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.2, 0.2),
      star: Math.random() < 0.25,
      life: 0,
    })
  }
  return list
}

function drawStar(ctx, size) {
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? size * 0.45 : size
    const a = (Math.PI / 5) * i - Math.PI / 2
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  ctx.closePath()
  ctx.fill()
}

function tick() {
  const c = canvas.value
  if (!c) return
  const ctx = c.getContext('2d')
  const { width, height } = c
  ctx.clearRect(0, 0, width, height)
  particles = particles.filter((p) => p.y < height + 40 && p.life < 360)
  for (const p of particles) {
    p.life++
    p.vy += 0.28 // gravity
    p.vx *= 0.985 // air drag
    p.vy *= 0.985
    p.x += p.vx + Math.sin((p.life + p.size) / 12) * 0.6 // flutter
    p.y += p.vy
    p.rot += p.vr
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rot)
    ctx.globalAlpha = Math.min(1, (360 - p.life) / 60)
    ctx.fillStyle = p.color
    if (p.star) drawStar(ctx, p.size * 0.8)
    else ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2 * (0.6 + Math.abs(Math.sin(p.life / 6))))
    ctx.restore()
  }
  if (particles.length) frame = requestAnimationFrame(tick)
  else {
    running = false
    ctx.clearRect(0, 0, width, height)
  }
}

function fire() {
  const c = canvas.value
  if (!c) return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  c.width = window.innerWidth
  c.height = window.innerHeight
  particles.push(...spawn(c.width, c.height))
  if (!running) {
    running = true
    frame = requestAnimationFrame(tick)
  }
}

onBeforeUnmount(() => cancelAnimationFrame(frame))

defineExpose({ fire })
</script>

<template>
  <canvas ref="canvas" class="confetti-canvas" aria-hidden="true"></canvas>
</template>
