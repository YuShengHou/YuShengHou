<script setup lang="ts">
import { projects } from '~/data/site'

const active = ref(0)
const current = computed(() => projects[active.value]!)
const total = projects.length

function go(step: number) {
  active.value = (active.value + step + total) % total
}
</script>

<template>
  <section id="projects" class="section">
    <div class="container">
      <SectionHeading
        index="02"
        eyebrow="Projects"
        title="做过的项目"
        description="从访客预约、组织架构同步到在线课程系统，几个落地过的开发与运维项目。"
      />

      <div class="showcase" data-reveal>
        <div class="showcase-bar">
          <div class="show-tabs" role="tablist" aria-label="项目列表">
            <button
              v-for="(project, i) in projects"
              :key="project.slug"
              type="button"
              class="show-tab"
              role="tab"
              :aria-selected="active === i"
              :tabindex="active === i ? 0 : -1"
              @click="active = i"
            >
              <span class="show-tab-idx">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="show-tab-name">{{ project.title }}</span>
            </button>
          </div>

          <div class="show-nav">
            <span class="show-counter" aria-hidden="true">
              {{ String(active + 1).padStart(2, '0') }} / {{ String(total).padStart(2, '0') }}
            </span>
            <button type="button" class="arrow-btn" aria-label="上一个项目" @click="go(-1)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M19 12H5" />
                <path d="m11 18-6-6 6-6" />
              </svg>
            </button>
            <button type="button" class="arrow-btn" aria-label="下一个项目" @click="go(1)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        <Transition name="panel" mode="out-in">
          <div :key="active" class="show-panel" role="tabpanel">
            <div class="show-info">
              <p class="show-cat">{{ current.linkLabel }} · {{ current.year }}</p>
              <h3>{{ current.title }}</h3>
              <p class="show-tagline">{{ current.tagline }}</p>

              <ul class="show-points">
                <li v-for="point in current.points" :key="point">{{ point }}</li>
              </ul>

              <div class="show-tags">
                <span v-for="tag in current.tags" :key="tag" class="chip">{{ tag }}</span>
              </div>

              <div class="show-foot">
                <a
                  v-if="current.href"
                  class="show-link"
                  :href="current.href"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  查看项目
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </a>
                <span v-else class="show-note">{{ current.linkLabel }} · 无公开链接</span>
              </div>
            </div>

            <div class="show-visual" aria-hidden="true">
              <span class="v-idx">{{ String(active + 1).padStart(2, '0') }}</span>
              <span class="v-slug">~/projects/{{ current.slug }}</span>
              <div class="v-rings">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span class="v-arrow">→</span>
            </div>
          </div>
        </Transition>

        <button type="button" class="mobile-next" @click="go(1)">
          下一个项目
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.showcase {
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.showcase-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
}

.show-tabs {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
}

.show-tabs::-webkit-scrollbar {
  display: none;
}

.show-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  font-size: 0.86rem;
  color: var(--text-muted);
  white-space: nowrap;
  transition:
    color 0.25s,
    background-color 0.25s;
}

.show-tab:hover {
  color: var(--text);
}

.show-tab-idx {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-faint);
}

.show-tab[aria-selected='true'] {
  color: var(--text);
  background: rgba(255, 255, 255, 0.06);
}

.show-tab[aria-selected='true'] .show-tab-idx {
  color: var(--accent);
}

.show-nav {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.show-counter {
  margin-right: 4px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text-faint);
  white-space: nowrap;
}

.arrow-btn {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border-strong);
  color: var(--text-muted);
  transition:
    color 0.25s,
    border-color 0.25s,
    background-color 0.25s;
}

.arrow-btn svg {
  width: 15px;
  height: 15px;
}

.arrow-btn:hover {
  color: var(--accent-strong);
  border-color: var(--accent-border);
  background: var(--accent-soft);
}

.show-panel {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(24px, 4vw, 48px);
  padding: clamp(28px, 4vw, 44px) 0;
  align-items: center;
}

.show-cat {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.08em;
  color: var(--accent);
}

.show-info h3 {
  margin: 12px 0 10px;
  font-size: clamp(1.5rem, 2.6vw, 1.9rem);
}

.show-tagline {
  color: var(--text);
  font-size: 1rem;
}

.show-points {
  display: grid;
  gap: 8px;
  margin-top: 20px;
  padding-left: 0;
  list-style: none;
}

.show-points li {
  position: relative;
  padding-left: 18px;
  color: var(--text-muted);
  font-size: 0.94rem;
}

.show-points li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.72em;
  width: 6px;
  height: 1px;
  background: var(--accent);
}

.show-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 22px;
}

.show-foot {
  margin-top: 24px;
}

.show-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent-strong);
  transition: gap 0.3s var(--ease-out);
}

.show-link:hover {
  gap: 10px;
}

.show-link svg {
  width: 14px;
  height: 14px;
}

.show-note {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.04em;
  color: var(--text-faint);
}

/* abstract visual panel */
.show-visual {
  position: relative;
  aspect-ratio: 4 / 3;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background:
    radial-gradient(420px 280px at 75% 15%, rgba(233, 180, 76, 0.1), transparent 65%),
    linear-gradient(180deg, #10151b, #0c1014);
  overflow: hidden;
}

.show-visual::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 36px 36px;
  -webkit-mask-image: radial-gradient(circle at 60% 45%, #000 20%, transparent 85%);
  mask-image: radial-gradient(circle at 60% 45%, #000 20%, transparent 85%);
}

.v-idx {
  position: absolute;
  left: 22px;
  bottom: 14px;
  font-family: var(--font-display);
  font-size: clamp(4rem, 8vw, 6rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(233, 180, 76, 0.5);
}

.v-slug {
  position: absolute;
  left: 24px;
  top: 22px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-muted);
}

.v-rings {
  position: absolute;
  right: -18%;
  top: 50%;
  width: 70%;
  aspect-ratio: 1;
  transform: translateY(-50%);
}

.v-rings span {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.v-rings span:nth-child(2) {
  inset: 16%;
  border-color: rgba(255, 255, 255, 0.14);
}

.v-rings span:nth-child(3) {
  inset: 34%;
  border-color: var(--accent-border);
  background: radial-gradient(circle, rgba(233, 180, 76, 0.22), transparent 70%);
}

.v-arrow {
  position: absolute;
  right: 22px;
  bottom: 18px;
  font-family: var(--font-mono);
  font-size: 1rem;
  color: var(--accent);
}

.mobile-next {
  display: none;
}

@media (max-width: 860px) {
  .show-panel {
    grid-template-columns: 1fr;
  }

  .show-visual {
    order: -1;
    aspect-ratio: 16 / 9;
  }

  .show-nav {
    display: none;
  }
}

@media (max-width: 640px) {
  .mobile-next {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    width: 100%;
    padding: 14px 0 0;
    border-top: 1px solid var(--border);
    font-size: 0.86rem;
    color: var(--text-muted);
  }

  .mobile-next svg {
    width: 14px;
    height: 14px;
  }
}
</style>
