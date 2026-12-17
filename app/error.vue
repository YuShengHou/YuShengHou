<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()

function go(path: string) {
  clearError({ redirect: path })
}
</script>

<template>
  <div>
    <SiteBackdrop />
    <SiteNav />
    <main id="main">
      <section class="not-found">
        <div class="container">
          <p class="code gradient-text intro" style="--d: 60ms">404</p>
          <h1 class="intro" style="--d: 160ms">这条路径没有内容</h1>
          <p class="desc intro" style="--d: 260ms">
            页面可能已经被移动，或者链接输错了。回到首页继续浏览吧。
          </p>
          <div class="actions intro" style="--d: 360ms">
            <button class="btn btn-primary" type="button" @click="go('/')">返回首页</button>
            <button class="btn btn-ghost" type="button" @click="go('/blog/')">看看文章</button>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.not-found {
  display: grid;
  place-items: center;
  min-height: 100svh;
  padding: calc(var(--nav-h) + 48px) 0 64px;
  text-align: center;
}

.code {
  font-family: var(--font-display);
  font-size: clamp(5rem, 16vw, 9rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
}

h1 {
  margin-top: 14px;
  font-size: clamp(1.6rem, 3.6vw, 2.2rem);
}

.desc {
  max-width: 42ch;
  margin: 14px auto 0;
  color: var(--text-muted);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-top: 32px;
}
</style>
