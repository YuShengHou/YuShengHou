<script setup lang="ts">
import { nav, site } from '~/data/site'

const year = new Date().getFullYear()

function toTop() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="brand-dot" aria-hidden="true">止</span>
        <span>© {{ year }} {{ site.name }} · 个人网站</span>
      </div>

      <nav class="footer-links" aria-label="页脚导航">
        <NuxtLink v-for="item in nav" :key="item.href" :to="item.href">{{ item.label }}</NuxtLink>
      </nav>

      <button type="button" class="to-top" @click="toTop">
        回到顶部
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </button>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border);
  padding: 26px 0;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  font-size: 0.82rem;
  color: var(--text-faint);
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.brand-dot {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--accent);
  color: #0b0d0f;
  font-family: var(--font-display);
  font-size: 0.66rem;
  font-weight: 700;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 18px;
}

.footer-links a {
  color: var(--text-muted);
  transition: color 0.25s;
}

.footer-links a:hover {
  color: var(--accent-strong);
}

.to-top {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  color: var(--text-muted);
  transition: color 0.25s;
}

.to-top svg {
  width: 13px;
  height: 13px;
  transition: transform 0.3s var(--ease-out);
}

.to-top:hover {
  color: var(--accent-strong);
}

.to-top:hover svg {
  transform: translateY(-3px);
}
</style>
