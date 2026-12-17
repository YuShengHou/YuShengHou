<script setup lang="ts">
const stars = Array.from({ length: 64 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280
  const seed2 = (i * 4703 + 7919) % 104729
  return {
    left: `${(seed / 233280) * 100}%`,
    top: `${(seed2 / 104729) * 100}%`,
    size: `${1 + ((seed2 % 3) * 0.7)}px`,
    delay: `${((seed % 60) / 10).toFixed(1)}s`,
    duration: `${(3 + (seed2 % 5)).toFixed(0)}s`,
  }
})
</script>

<template>
  <div class="backdrop" aria-hidden="true">
    <span
      v-for="(star, i) in stars"
      :key="i"
      class="star"
      :style="{
        left: star.left,
        top: star.top,
        width: star.size,
        height: star.size,
        animationDelay: star.delay,
        animationDuration: star.duration,
      }"
    ></span>
    <span class="glow-star g1"></span>
    <span class="glow-star g2"></span>
    <span class="glow-star g3"></span>
    <div class="beam"></div>
    <div class="vignette"></div>
  </div>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  background:
    radial-gradient(1200px 700px at 70% 10%, rgba(233, 180, 76, 0.05), transparent 60%),
    radial-gradient(900px 600px at 10% 90%, rgba(120, 150, 190, 0.05), transparent 60%),
    var(--bg);
}

.star {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.75);
  opacity: 0.25;
  animation: twinkle ease-in-out infinite;
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.12;
  }
  50% {
    opacity: 0.85;
  }
}

.glow-star {
  position: absolute;
  border-radius: 50%;
  background: #fff;
  box-shadow:
    0 0 8px 2px rgba(255, 255, 255, 0.7),
    0 0 28px 8px rgba(233, 180, 76, 0.2);
  animation: glow-pulse 6s ease-in-out infinite;
}

.g1 {
  left: 14%;
  top: 18%;
  width: 4px;
  height: 4px;
}

.g2 {
  right: 12%;
  top: 46%;
  width: 3px;
  height: 3px;
  animation-delay: 1.8s;
}

.g3 {
  left: 58%;
  bottom: 12%;
  width: 3px;
  height: 3px;
  animation-delay: 3.2s;
}

@keyframes glow-pulse {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(0.85);
  }
  50% {
    opacity: 1;
    transform: scale(1.15);
  }
}

.beam {
  position: absolute;
  left: 30%;
  top: -20%;
  width: 1px;
  height: 140%;
  background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  transform: rotate(24deg);
  transform-origin: top center;
}

.vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 120% 90% at 50% 45%, transparent 55%, rgba(0, 0, 0, 0.5) 100%);
}
</style>
