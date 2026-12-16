<script setup lang="ts">
defineProps<{
  title: string
  buttonText?: string
  buttonLink?: string
}>()
</script>

<template>
  <section class="py-12 text-center">
    <h1 class="text-4xl font-bold">{{ title }}</h1>
    <div class="mt-4 text-lg text-gray-600">
      <slot />
    </div>
    <NuxtLink
      v-if="buttonText && buttonLink"
      :to="buttonLink"
      class="mt-6 inline-block rounded bg-gray-900 px-5 py-2 text-white"
    >
      {{ buttonText }}
    </NuxtLink>
  </section>
</template>
