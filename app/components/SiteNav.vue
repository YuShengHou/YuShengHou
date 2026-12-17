<script setup lang="ts">
import { nav, site } from '~/data/site'

const route = useRoute()
const open = ref(false)
const scrolled = ref(false)
const progress = ref(0)
let frame = 0

function updateScroll() {
  frame = 0
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
  scrolled.value = window.scrollY > 24
}

function onScroll() {
  if (frame) return
  frame = requestAnimationFrame(updateScroll)
}

function isActive(href: string) {
  if (href.includes('#')) return false
  return href === '/' ? route.path === '/' : route.path.startsWith(href)
}

function onNavClick(event: MouseEvent, href: string) {
  const url = new URL(href, window.location.origin)
  if (url.pathname !== route.path || !url.hash) return
  const target = document.getElementById(url.hash.slice(1))
  if (!target) return
  event.preventDefault()
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  history.replaceState({ ...history.state, current: window.location.pathname + window.location.search + url.hash }, '', `#${url.hash.slice(1)}`)
  open.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
}

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  updateScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  window.removeEventListener('keydown', onKeydown)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <header class="nav" :class="{ 'is-scrolled': scrolled, 'is-open': open }">
    <div class="nav-progress" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true"></div>
    <div class="container nav-inner">
      <NuxtLink class="brand" to="/" :aria-label="`${site.name} 首页`" @click="open = false">
        <span class="brand-dot" aria-hidden="true">止</span>
        <span class="brand-name">{{ site.name }} <em>/ Zhishui</em></span>
      </NuxtLink>

      <nav id="nav-menu" class="nav-links" aria-label="主导航">
        <NuxtLink
          v-for="item in nav"
          :key="item.href"
          :to="item.href"
          :aria-current="isActive(item.href) ? 'page' : undefined"
          @click="onNavClick($event, item.href)"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <a class="nav-mail" href="mailto:mainhou@qq.com">发邮件</a>

      <button
        class="nav-toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="nav-menu"
        :aria-label="open ? '关闭菜单' : '打开菜单'"
        @click="open = !open"
      >
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  height: var(--nav-h);
  border-bottom: 1px solid transparent;
  transition:
    background-color 0.35s,
    border-color 0.35s,
    backdrop-filter 0.35s;
}

.nav.is-scrolled {
  background: rgba(11, 13, 15, 0.78);
  backdrop-filter: blur(16px);
  border-bottom-color: var(--border);
}

.nav-progress {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 2px;
  transform-origin: 0 50%;
  background: var(--accent);
  opacity: 0.85;
}

.nav-inner {
  display: flex;
  align-items: center;
  gap: 22px;
  height: 100%;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.98rem;
}

.brand-dot {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--accent);
  color: #0b0d0f;
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 700;
}

.brand-name em {
  margin-left: 4px;
  font-style: normal;
  font-weight: 400;
  color: var(--text-faint);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
}

.nav-links a {
  position: relative;
  padding: 0.4rem 0.75rem;
  font-size: 0.9rem;
  color: var(--text-muted);
  transition: color 0.25s;
}

.nav-links a:hover {
  color: var(--text);
}

.nav-links a[aria-current='page'] {
  color: var(--accent-strong);
}

.nav-links a[aria-current='page']::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 14px;
  height: 1px;
  transform: translateX(-50%);
  background: var(--accent);
}

.nav-mail {
  padding: 0.38rem 0.95rem;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  font-size: 0.82rem;
  color: var(--text);
  transition:
    border-color 0.25s,
    color 0.25s;
}

.nav-mail:hover {
  border-color: var(--accent-border);
  color: var(--accent-strong);
}

.nav-toggle {
  display: none;
}

@media (max-width: 820px) {
  .nav-mail {
    display: none;
  }

  .nav-toggle {
    display: inline-flex;
    flex-direction: column;
    justify-content: center;
    gap: 6px;
    width: 40px;
    height: 40px;
    margin-left: auto;
    padding: 0 10px;
    border-radius: 10px;
    border: 1px solid var(--border);
  }

  .nav-toggle span {
    display: block;
    height: 1.5px;
    background: var(--text);
    transition: transform 0.3s var(--ease-out);
  }

  .nav.is-open .nav-toggle span:nth-child(1) {
    transform: translateY(3.75px) rotate(45deg);
  }

  .nav.is-open .nav-toggle span:nth-child(2) {
    transform: translateY(-3.75px) rotate(-45deg);
  }

  .nav-links {
    position: absolute;
    left: 16px;
    right: 16px;
    top: calc(var(--nav-h) + 8px);
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    margin-left: 0;
    padding: 8px;
    border-radius: var(--radius-md);
    background: rgba(13, 16, 20, 0.98);
    border: 1px solid var(--border);
    backdrop-filter: blur(16px);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-8px);
    transition:
      opacity 0.25s,
      transform 0.3s var(--ease-out),
      visibility 0.25s;
  }

  .nav.is-open .nav-links {
    opacity: 1;
    visibility: visible;
    transform: none;
  }

  .nav-links a {
    padding: 0.7rem 0.8rem;
    font-size: 0.96rem;
  }

  .nav-links a[aria-current='page']::after {
    display: none;
  }
}
</style>
