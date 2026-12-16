<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <div class="rounded border border-gray-200 p-4">
    <h3 class="font-semibold">{{ title }}</h3>
    <div class="mt-1 text-sm text-gray-500">
      <slot />
    </div>
  </div>
</template>
