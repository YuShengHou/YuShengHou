<script setup lang="ts">
import { site } from '~/data/site'

const { data: posts } = await useAsyncData('blog-posts', () =>
  queryCollection('blog').order('pubDate', 'DESC').all(),
)
const latest = computed(() => visiblePosts(posts.value).slice(0, 3))

useSeoMeta({
  title: `${site.name} · ${site.role}`,
  description: site.description,
})
</script>

<template>
  <div>
    <HeroSection />
    <AboutSection />
    <ProjectsSection />
    <WritingSection :posts="latest" />
    <LinksSection />
  </div>
</template>
