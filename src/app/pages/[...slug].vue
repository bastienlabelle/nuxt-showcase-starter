<script setup lang="ts">
const route = useRoute()
// Apache ajoute un slash final aux URL de dossiers : on le retire
const path = route.path.replace(/(?<=.)\/+$/, '')

const { data: page } = await useAsyncData(
  `page-${path}`,
  () => queryCollection('pages').path(path).first(),
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page introuvable', fatal: true })
}

useSeoMeta({
  title: () => page.value?.seo?.title || page.value?.title,
  ogTitle: () => page.value?.seo?.title || page.value?.title,
  description: () => page.value?.seo?.description || page.value?.description,
  ogDescription: () => page.value?.seo?.description || page.value?.description,
})
</script>

<template>
  <ContentRenderer v-if="page" :value="page" />
</template>
