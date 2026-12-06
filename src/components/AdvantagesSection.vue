<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useI18n } from 'vue-i18n'
import { Fingerprint, Gauge, LifeBuoy, ShieldCheck } from 'lucide-vue-next'
import SectionHeading from './SectionHeading.vue'

const { t, tm, locale } = useI18n()

interface AdvantageItem {
  icon: string
  title: string
  desc: string
}

const icons: Record<string, Component> = {
  stability: ShieldCheck,
  efficiency: Gauge,
  custom: Fingerprint,
  companion: LifeBuoy
}

const items = computed(() => {
  void locale.value
  return tm('advantages.items') as unknown as AdvantageItem[]
})
</script>

<template>
  <section id="advantages" class="relative border-b border-border py-20 md:py-28">
    <div class="neo-container">
      <SectionHeading
        :eyebrow="t('home.advantagesEyebrow')"
        :title="t('advantages.title')"
        :description="t('advantages.subtitle')"
      />

      <div class="mt-14 grid border-t border-l border-border md:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="(item, index) in items"
          :key="item.title"
          class="group relative flex flex-col gap-6 border-r border-b border-border p-7 transition-colors hover:bg-accent/[0.03] md:p-8"
          data-reveal
        >
          <div class="flex items-start justify-between">
            <span
              class="flex size-11 items-center justify-center rounded-md border border-accent/25 bg-accent/10 text-accent"
            >
              <component :is="icons[item.icon] ?? ShieldCheck" class="size-5" />
            </span>
            <span class="font-mono text-[10px] tracking-[0.24em] text-muted-foreground/50">
              0{{ index + 1 }}
            </span>
          </div>
          <div class="flex flex-col gap-3">
            <h3 class="text-xl font-semibold tracking-tight">{{ item.title }}</h3>
            <p class="text-sm leading-relaxed text-muted-foreground">{{ item.desc }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
