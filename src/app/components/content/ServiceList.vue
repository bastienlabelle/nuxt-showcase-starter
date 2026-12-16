<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <section class="py-8">
    <h2 class="text-2xl font-bold">{{ title }}</h2>
    <div class="mt-4 grid gap-4 sm:grid-cols-2">
      <slot />
    </div>
  </section>
</template>
