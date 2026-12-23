<script setup lang="ts">
const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('pages'))
const { data: settings } = await useSettings()
</script>

<template>
  <header class="border-b border-gray-200">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
      <NuxtLink to="/" class="font-semibold">{{ settings?.siteName }}</NuxtLink>
      <nav class="flex gap-4 text-sm">
        <NuxtLink v-for="item in navigation" :key="item.path" :to="item.path">
          {{ item.title }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
