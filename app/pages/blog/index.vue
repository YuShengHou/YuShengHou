<script setup lang="ts">
import { site } from '~/data/site'

const { data: posts } = await useAsyncData('blog-posts', () =>
  queryCollection('blog').order('pubDate', 'DESC').all(),
)
const list = computed(() => visiblePosts(posts.value))

useSeoMeta({
  title: `文章 · ${site.name}`,
  description: '记录系统运维、开发和日常工作中的一些笔记。',
})
</script>

<template>
  <div>
    <section class="page-head">
      <div class="container">
        <p class="kicker intro" style="--d: 60ms">
          <span class="idx">01</span>
          <span class="slash">/</span>
          <span class="eyebrow">Blog</span>
        </p>
        <h1 class="intro" style="--d: 140ms">
          文章
          <span class="count">{{ list.length }}</span>
        </h1>
        <p class="sub intro" style="--d: 240ms">
          随手记下的一些工作笔记。所有文章都用 Markdown 写。
        </p>
      </div>
    </section>

    <section class="section list-section">
      <div class="container">
        <div v-if="list.length > 0" class="post-list">
          <PostCard v-for="(post, i) in list" :key="post.path" :post="post" :delay="i * 80" />
        </div>
        <p v-else class="empty" data-reveal>
          还没有文章，去 <code>content/blog/</code> 新建第一篇 Markdown 吧。
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-head {
  padding-top: calc(var(--nav-h) + clamp(64px, 9vw, 100px));
  padding-bottom: 6px;
}

.kicker {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.08em;
  color: var(--text-faint);
}

.idx {
  color: var(--accent);
}

.slash {
  opacity: 0.5;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.16em;
}

h1 {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: clamp(2rem, 4.4vw, 2.8rem);
}

.count {
  display: inline-grid;
  place-items: center;
  min-width: 30px;
  height: 26px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid var(--accent-border);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--accent-strong);
}

.sub {
  max-width: 52ch;
  margin-top: 14px;
  color: var(--text-muted);
  font-size: 0.98rem;
}

.list-section {
  padding-top: clamp(32px, 4vw, 44px);
}

.empty {
  color: var(--text-muted);
}

.empty code {
  font-family: var(--font-mono);
  font-size: 0.88em;
  color: var(--accent-strong);
}
</style>
