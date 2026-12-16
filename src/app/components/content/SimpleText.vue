<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <section class="py-8">
    <h2 class="text-2xl font-bold">{{ title }}</h2>
    <div class="mt-3 space-y-3">
      <slot />
    </div>
  </section>
</template>
