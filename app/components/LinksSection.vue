<script setup lang="ts">
import { links } from '~/data/site'

const isExternal = (href: string) => href.startsWith('http')
</script>

<template>
  <section id="links" class="section">
    <div class="container">
      <SectionHeading
        index="04"
        eyebrow="Links"
        title="找到我"
        description="想交流系统运维、开发或者工作上的事，直接发邮件就行。"
      />

      <div class="contact-list">
        <a
          v-for="(link, i) in links"
          :key="link.name"
          class="contact-row"
          :href="link.href"
          :target="isExternal(link.href) ? '_blank' : undefined"
          :rel="isExternal(link.href) ? 'noopener noreferrer' : undefined"
          data-reveal
          :style="{ '--reveal-delay': `${i * 70}ms` }"
        >
          <span class="contact-icon" aria-hidden="true">
            <svg v-if="link.icon === 'github'" viewBox="0 0 24 24" fill="currentColor">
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
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </span>

          <span class="contact-main">
            <span class="contact-name">{{ link.name }}</span>
            <span class="contact-desc">{{ link.description }}</span>
          </span>

          <span class="contact-handle">{{ link.handle }}</span>

          <span class="contact-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-list {
  border-top: 1px solid var(--border);
}

.contact-row {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) auto auto;
  gap: 18px;
  align-items: center;
  padding: 18px 4px;
  border-bottom: 1px solid var(--border);
  transition: background-color 0.25s;
}

.contact-row:hover {
  background: rgba(255, 255, 255, 0.02);
}

.contact-icon {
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
    background-color 0.25s;
}

.contact-icon svg {
  width: 17px;
  height: 17px;
}

.contact-row:hover .contact-icon {
  color: var(--accent-strong);
  border-color: var(--accent-border);
  background: var(--accent-soft);
}

.contact-main {
  display: grid;
  gap: 1px;
  min-width: 0;
}

.contact-name {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1rem;
}

.contact-desc {
  font-size: 0.84rem;
  color: var(--text-muted);
}

.contact-handle {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--text-muted);
  transition: color 0.25s;
}

.contact-row:hover .contact-handle {
  color: var(--accent-strong);
}

.contact-arrow {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  color: var(--text-faint);
  transition:
    transform 0.3s var(--ease-out),
    color 0.25s;
}

.contact-arrow svg {
  width: 14px;
  height: 14px;
}

.contact-row:hover .contact-arrow {
  color: var(--accent);
  transform: translate(2px, -2px);
}

@media (max-width: 640px) {
  .contact-row {
    grid-template-columns: 40px minmax(0, 1fr) auto;
    gap: 12px;
    padding: 16px 0;
  }

  .contact-handle {
    grid-column: 2;
    font-size: 0.78rem;
  }

  .contact-arrow {
    grid-column: 3;
    grid-row: 1;
  }
}
</style>
