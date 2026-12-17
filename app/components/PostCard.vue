<script setup lang="ts">
import type { PostDoc } from '~/utils/posts'

const props = withDefaults(
  defineProps<{
    post: PostDoc
    delay?: number
  }>(),
  { delay: 0 },
)
</script>

<template>
  <NuxtLink
    class="post-row"
    :to="props.post.path"
    data-reveal
    :style="{ '--reveal-delay': `${props.delay}ms` }"
  >
    <div class="post-meta">
      <time :datetime="new Date(props.post.pubDate).toISOString()">
        {{ formatDate(props.post.pubDate) }}
      </time>
      <span>{{ readingTime(props.post.body) }} 分钟</span>
    </div>

    <div class="post-main">
      <h3 class="post-title">{{ props.post.title }}</h3>
      <p class="post-desc">{{ props.post.description }}</p>
      <div v-if="props.post.tags?.length" class="post-tags">
        <span v-for="tag in props.post.tags" :key="tag"># {{ tag }}</span>
      </div>
    </div>

    <span class="post-arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    </span>
  </NuxtLink>
</template>

<style scoped>
.post-row {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr) auto;
  gap: 20px;
  align-items: start;
  padding: 24px 0;
  border-top: 1px solid var(--border);
  transition: border-color 0.3s;
}

.post-row:last-child {
  border-bottom: 1px solid var(--border);
}

.post-meta {
  display: grid;
  gap: 4px;
  padding-top: 4px;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-faint);
}

.post-title {
  font-size: 1.2rem;
  transition: color 0.25s;
}

.post-desc {
  max-width: 62ch;
  margin-top: 6px;
  color: var(--text-muted);
  font-size: 0.93rem;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 10px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-faint);
}

.post-arrow {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--border);
  color: var(--text-faint);
  transition:
    transform 0.3s var(--ease-out),
    border-color 0.3s,
    color 0.3s,
    background-color 0.3s;
}

.post-arrow svg {
  width: 14px;
  height: 14px;
}

.post-row:hover .post-title {
  color: var(--accent-strong);
}

.post-row:hover .post-arrow {
  transform: translateX(4px);
  border-color: var(--accent-border);
  background: var(--accent-soft);
  color: var(--accent);
}

@media (max-width: 720px) {
  .post-row {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px;
    padding: 20px 0;
  }

  .post-meta {
    grid-column: 1 / -1;
    display: flex;
    gap: 10px;
  }

  .post-arrow {
    align-self: center;
  }
}
</style>
