<script setup lang="ts">
defineProps<{
  index: string
  eyebrow: string
  title: string
  description?: string
}>()
</script>

<template>
  <div class="section-head" data-reveal>
    <p class="kicker">
      <span class="idx">{{ index }}</span>
      <span class="slash">/</span>
      <span class="eyebrow">{{ eyebrow }}</span>
    </p>
    <h2 class="title">{{ title }}</h2>
    <p v-if="description" class="desc">{{ description }}</p>
  </div>
</template>

<style scoped>
.section-head {
  max-width: 680px;
  margin-bottom: var(--head-mb, clamp(32px, 4vw, 48px));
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

.title {
  font-size: clamp(1.75rem, 3.2vw, 2.35rem);
}

.desc {
  margin-top: 12px;
  color: var(--text-muted);
  font-size: 0.98rem;
}
</style>
