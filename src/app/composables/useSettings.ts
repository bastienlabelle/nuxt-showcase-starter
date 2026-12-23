export const useSettings = () =>
  useAsyncData('settings', () => queryCollection('settings').first())
