<script setup lang="ts">
const { data: settings } = await useSettings()
</script>

<template>
  <footer class="border-t border-gray-200">
    <div v-if="settings" class="mx-auto flex max-w-5xl flex-wrap justify-between gap-4 px-4 py-4 text-sm text-gray-500">
      <p>© {{ new Date().getFullYear() }} {{ settings.siteName }}</p>
      <address class="flex flex-wrap gap-4 not-italic">
        <span>{{ settings.address }}</span>
        <a :href="`tel:${settings.phone.replace(/\s/g, '')}`">{{ settings.phone }}</a>
        <a :href="`mailto:${settings.email}`">{{ settings.email }}</a>
      </address>
    </div>
  </footer>
</template>
