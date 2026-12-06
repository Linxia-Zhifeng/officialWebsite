<script setup lang="ts">
import { nextTick, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import HomePage from './pages/HomePage.vue'
import { scanReveals } from './composables/useScrollAnimation'

const { locale } = useI18n()

onMounted(() => {
  window.requestAnimationFrame(() => scanReveals())
})

watch(locale, async () => {
  await nextTick()
  scanReveals()
})
</script>

<template>
  <div id="app-wrapper" class="flex min-h-svh flex-col bg-background">
    <Header />
    <main class="flex-1">
      <HomePage />
    </main>
    <Footer />
  </div>
</template>
