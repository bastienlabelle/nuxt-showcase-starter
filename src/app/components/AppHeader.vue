<script setup lang="ts">
const { data: settings } = await useAsyncData('settings', () => queryCollection('settings').first())
</script>

<template>
  <header class="border-b border-gray-200">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
      <NuxtLink to="/" class="font-semibold">Nuxt Starter</NuxtLink>
      <nav class="flex gap-4 text-sm">
        <NuxtLink v-for="item in settings?.nav" :key="item.to" :to="item.to">
          {{ item.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
