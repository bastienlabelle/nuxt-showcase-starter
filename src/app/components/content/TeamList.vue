<script setup lang="ts">
defineProps<{
  title: string
}>()

const { data: team } = await useAsyncData('team', () =>
  queryCollection('team').order('order', 'ASC').all())
</script>

<template>
  <section class="py-8">
    <h2 class="text-2xl font-bold">{{ title }}</h2>
    <ul class="mt-4 grid gap-4 sm:grid-cols-2">
      <li v-for="member in team" :key="member.id" class="rounded border border-gray-200 p-4">
        <p class="font-semibold">{{ member.name }}</p>
        <p class="mt-1 text-sm text-gray-500">{{ member.role }}</p>
      </li>
    </ul>
  </section>
</template>
