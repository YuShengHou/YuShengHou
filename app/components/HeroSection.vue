<script setup lang="ts">
import { links, site } from '~/data/site'

const satellites = [
  { label: 'POS', deg: 18 },
  { label: 'ERP', deg: 104 },
  { label: '小程序', deg: 196 },
  { label: '停车场', deg: 288 },
]
const RX = 224
const RY = 82
const satellitesPoints = satellites.map((s) => {
  const rad = (s.deg * Math.PI) / 180
  return { ...s, x: 280 + RX * Math.cos(rad), y: 280 + RY * Math.sin(rad) }
})
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker intro" style="--d: 80ms">
          <span class="dot" aria-hidden="true"></span>
          {{ site.role }}
        </p>
        <h1 class="hero-title intro" style="--d: 160ms">我是{{ site.name }}</h1>
        <p class="hero-lead intro" style="--d: 260ms">{{ site.description }}</p>
        <p class="hero-sub intro" style="--d: 340ms">
          计算机专业出身，做过 Web 开发和系统运维。工作之外，喜欢把踩过的坑记下来。
        </p>

        <div class="hero-social intro" style="--d: 420ms">
          <a
            v-for="link in links"
            :key="link.name"
            class="social-btn"
            :href="link.href"
            :target="link.href.startsWith('http') ? '_blank' : undefined"
            :rel="link.href.startsWith('http') ? 'noopener noreferrer' : undefined"
            :aria-label="link.name"
            :title="link.name"
          >
            <svg v-if="link.icon === 'github'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
              />
            </svg>
            <svg
              v-else-if="link.icon === 'mail'"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
            <svg
              v-else-if="link.icon === 'wechat'"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
              />
            </svg>
            <svg
              v-else
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </a>
        </div>

        <div class="hero-stats intro" style="--d: 500ms">
          <div class="stat-big">
            <span class="num">04</span>
            <span class="lbl">个做过的开发 / 运维项目</span>
          </div>
          <div class="stat-row">
            <div>
              <span class="num-sm">4 类</span>
              <span class="lbl">日常运维的业务系统</span>
            </div>
            <div>
              <span class="num-sm">3 篇</span>
              <span class="lbl">记下来的工作笔记</span>
            </div>
          </div>
        </div>

        <a class="hero-hint intro" style="--d: 580ms" href="#about">
          往下看看，了解我在做什么
          <span class="hint-arrow" aria-hidden="true">↓</span>
        </a>
      </div>

      <div class="hero-visual intro" style="--d: 420ms" aria-hidden="true">
        <svg class="orbit" viewBox="0 0 560 560">
          <defs>
            <radialGradient id="starHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#f5c76b" stop-opacity="0.55" />
              <stop offset="45%" stop-color="#e9b44c" stop-opacity="0.16" />
              <stop offset="100%" stop-color="#e9b44c" stop-opacity="0" />
            </radialGradient>
          </defs>

          <circle cx="280" cy="280" r="128" fill="url(#starHalo)" />

          <g transform="rotate(-18 280 280)">
            <ellipse cx="280" cy="280" rx="224" ry="82" class="ring" />
            <ellipse cx="280" cy="280" rx="164" ry="60" class="ring ring-soft" />
            <ellipse cx="280" cy="280" rx="104" ry="38" class="ring ring-soft" />
            <circle cx="280" cy="280" r="252" class="ring ring-dashed" />

            <g v-for="sat in satellitesPoints" :key="sat.label" class="sat">
              <circle :cx="sat.x" :cy="sat.y" r="10" class="sat-halo" />
              <circle :cx="sat.x" :cy="sat.y" r="3.5" class="sat-dot" />
              <line :x1="sat.x" :y1="sat.y" :x2="280 + (sat.x - 280) * 1.14" :y2="280 + (sat.y - 280) * 1.14" class="sat-line" />
              <text :x="sat.x + 12" :y="sat.y + 4" class="sat-label">{{ sat.label }}</text>
            </g>
          </g>

          <circle cx="280" cy="280" r="4" class="core-dot" />
        </svg>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 100svh;
  padding-top: calc(var(--nav-h) + 40px);
  padding-bottom: 72px;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(28px, 5vw, 64px);
  align-items: center;
}

.hero-kicker {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px rgba(233, 180, 76, 0.8);
}

.hero-title {
  margin-bottom: 18px;
  font-size: clamp(2.8rem, 6.4vw, 4.5rem);
  font-weight: 700;
  letter-spacing: -0.03em;
}

.hero-lead {
  max-width: 46ch;
  color: var(--text);
  font-size: clamp(1rem, 1.5vw, 1.12rem);
}

.hero-sub {
  max-width: 46ch;
  margin-top: 10px;
  color: var(--text-muted);
  font-size: 0.96rem;
}

.hero-social {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;
}

.social-btn {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--border-strong);
  color: var(--text-muted);
  transition:
    color 0.25s,
    border-color 0.25s,
    background-color 0.25s,
    transform 0.3s var(--ease-out);
}

.social-btn svg {
  width: 17px;
  height: 17px;
}

.social-btn:hover {
  color: var(--accent-strong);
  border-color: var(--accent-border);
  background: var(--accent-soft);
  transform: translateY(-2px);
}

.hero-stats {
  margin-top: 30px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
  max-width: 400px;
}

.stat-big {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.stat-big .num {
  font-family: var(--font-display);
  font-size: 2.7rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--text);
}

.lbl {
  color: var(--text-muted);
  font-size: 0.86rem;
}

.stat-row {
  display: flex;
  gap: 36px;
  margin-top: 16px;
}

.stat-row div {
  display: grid;
  gap: 2px;
}

.num-sm {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--text);
}

.stat-row .lbl {
  font-size: 0.8rem;
  color: var(--text-faint);
}

.hero-hint {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 28px;
  font-size: 0.86rem;
  color: var(--text-muted);
  transition: color 0.25s;
}

.hero-hint:hover {
  color: var(--accent-strong);
}

.hint-arrow {
  display: inline-block;
  animation: bob 2.2s ease-in-out infinite;
}

@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(4px);
  }
}

/* --- Orbit visual --- */
.hero-visual {
  display: flex;
  justify-content: center;
}

.orbit {
  width: 100%;
  max-width: 540px;
  height: auto;
  overflow: visible;
}

.ring {
  fill: none;
  stroke: rgba(255, 255, 255, 0.14);
  stroke-width: 1;
}

.ring-soft {
  stroke: rgba(255, 255, 255, 0.08);
}

.ring-dashed {
  fill: none;
  stroke: rgba(255, 255, 255, 0.12);
  stroke-width: 1;
  stroke-dasharray: 2 7;
  transform-origin: 280px 280px;
  animation: orbit-spin 90s linear infinite;
}

@keyframes orbit-spin {
  to {
    transform: rotate(360deg);
  }
}

.sat-halo {
  fill: rgba(233, 180, 76, 0.12);
}

.sat-dot {
  fill: var(--accent);
}

.sat-line {
  stroke: rgba(255, 255, 255, 0.14);
  stroke-width: 1;
}

.sat-label {
  fill: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
}

.core-dot {
  fill: #f5c76b;
  filter: drop-shadow(0 0 10px rgba(245, 199, 107, 0.95));
  animation: core-pulse 3.6s ease-in-out infinite;
  transform-origin: 280px 280px;
}

@keyframes core-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.3);
  }
}

@media (max-width: 960px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-visual {
    order: -1;
    max-width: 360px;
    margin-inline: auto;
  }

  .hero {
    padding-top: calc(var(--nav-h) + 28px);
    padding-bottom: 80px;
  }
}
</style>
