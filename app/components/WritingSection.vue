<script setup lang="ts">
import type { PostDoc } from '~/utils/posts'

defineProps<{
  posts: PostDoc[]
}>()
</script>

<template>
  <section id="writing" class="section">
    <div class="container">
      <div class="writing-head">
        <div style="--head-mb: 0px">
          <SectionHeading
            index="03"
            eyebrow="Writing"
            title="最近写的"
            description="随手记下的一些工作笔记。"
          />
        </div>
        <NuxtLink class="all-link" to="/blog/" data-reveal>
          全部文章
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </NuxtLink>
      </div>

      <div v-if="posts.length > 0" class="post-list">
        <PostCard v-for="(post, i) in posts" :key="post.path" :post="post" :delay="i * 80" />
      </div>
      <p v-else class="empty" data-reveal>
        还没有文章，在 <code>content/blog/</code> 新建一篇 Markdown 吧。
      </p>
    </div>
  </section>
</template>

<style scoped>
.writing-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px 24px;
  margin-bottom: clamp(28px, 4vw, 40px);
}

.writing-head > div {
  max-width: 680px;
}

.all-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
  font-size: 0.88rem;
  color: var(--text-muted);
  transition: color 0.25s;
}

.all-link svg {
  width: 14px;
  height: 14px;
  transition: transform 0.3s var(--ease-out);
}

.all-link:hover {
  color: var(--accent-strong);
}

.all-link:hover svg {
  transform: translateX(4px);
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
