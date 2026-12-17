<script setup lang="ts">
import { site } from '~/data/site'

const route = useRoute()
// Static hosts (GitHub Pages) add a trailing slash to directory URLs
const contentPath = computed(() => route.path.replace(/\/+$/, '') || '/')
const { data: post } = await useAsyncData(`post-${contentPath.value}`, () =>
  queryCollection('blog').path(contentPath.value).first(),
)

if (!post.value || (!import.meta.dev && post.value.draft)) {
  throw createError({ statusCode: 404, statusMessage: '文章不存在', fatal: true })
}

useSeoMeta({
  title: `${post.value.title} · ${site.name}`,
  description: post.value.description,
})
</script>

<template>
  <article v-if="post" class="article">
    <header class="article-head">
      <div class="container">
        <NuxtLink class="back intro" style="--d: 60ms" to="/blog/">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5" />
            <path d="m11 18-6-6 6-6" />
          </svg>
          返回文章列表
        </NuxtLink>

        <div class="article-meta intro" style="--d: 120ms">
          <time :datetime="new Date(post.pubDate).toISOString()">{{ formatDate(post.pubDate) }}</time>
          <span class="sep" aria-hidden="true"></span>
          <span>{{ readingTime(post.body) }} 分钟阅读</span>
          <span v-if="post.draft" class="draft-pill">草稿</span>
        </div>

        <h1 class="article-title intro" style="--d: 180ms">{{ post.title }}</h1>
        <p class="article-desc intro" style="--d: 260ms">{{ post.description }}</p>

        <div v-if="post.tags?.length" class="article-tags intro" style="--d: 340ms">
          <span v-for="tag in post.tags" :key="tag" class="chip"># {{ tag }}</span>
        </div>
      </div>
    </header>

    <div class="container article-body">
      <ContentRenderer :value="post" class="prose" data-reveal />

      <footer class="article-foot" data-reveal>
        <div class="foot-row">
          <p>如果这篇文章对你有帮助，欢迎通过<NuxtLink to="/#links">外链</NuxtLink>与我交流。</p>
          <NuxtLink class="btn btn-ghost" to="/blog/">更多文章</NuxtLink>
        </div>
      </footer>
    </div>
  </article>
</template>

<style scoped>
.article-head {
  padding-top: calc(var(--nav-h) + clamp(56px, 8vw, 88px));
  padding-bottom: clamp(26px, 4vw, 36px);
  border-bottom: 1px solid var(--border);
}

.article-head .container {
  max-width: 720px;
}

.back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 24px;
  font-size: 0.86rem;
  color: var(--text-muted);
  transition: color 0.25s;
}

.back svg {
  width: 14px;
  height: 14px;
  transition: transform 0.3s var(--ease-out);
}

.back:hover {
  color: var(--accent-strong);
}

.back:hover svg {
  transform: translateX(-4px);
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text-faint);
}

.sep {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--text-faint);
}

.draft-pill {
  padding: 1px 9px;
  border-radius: 999px;
  border: 1px solid var(--accent-border);
  color: var(--accent-strong);
}

.article-title {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  line-height: 1.24;
}

.article-desc {
  max-width: 60ch;
  margin-top: 14px;
  color: var(--text-muted);
  font-size: 1.02rem;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.article-body {
  padding-top: clamp(30px, 4vw, 44px);
  padding-bottom: clamp(64px, 8vw, 92px);
}

.article-body :deep(.prose) {
  margin-inline: auto;
}

.article-foot {
  max-width: 720px;
  margin: clamp(44px, 6vw, 60px) auto 0;
}

.foot-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.92rem;
}

.foot-row a {
  color: var(--accent-strong);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.foot-row .btn {
  padding: 0.55rem 1.15rem;
  font-size: 0.86rem;
}
</style>
