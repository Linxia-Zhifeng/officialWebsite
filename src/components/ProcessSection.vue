<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'

const { t, tm, locale } = useI18n()
const steps = computed(() => {
  void locale.value
  return tm('process.steps') as unknown as string[]
})
</script>

<template>
  <section id="process" class="relative overflow-hidden border-b border-border py-20 md:py-28">
    <div class="neo-dots pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
    <div class="neo-container relative">
      <SectionHeading
        :eyebrow="t('home.processEyebrow')"
        :title="t('process.title')"
        :description="t('process.subtitle')"
      />

      <div class="mt-14 grid gap-px bg-border md:grid-cols-5">
        <div
          v-for="(step, index) in steps"
          :key="step"
          class="group relative flex flex-col justify-between gap-10 bg-background p-6 transition-colors hover:bg-surface"
          data-reveal
          :data-reveal-delay="index * 0.06"
        >
          <div class="flex items-center justify-between">
            <span class="font-mono text-[10px] tracking-[0.22em] text-accent">
              STEP 0{{ index + 1 }}
            </span>
            <span class="size-1.5 rotate-45 bg-accent/40 transition-colors group-hover:bg-accent" />
          </div>
          <div class="flex flex-col gap-3">
            <span class="text-4xl font-semibold tracking-[-0.04em] text-foreground/10">
              0{{ index + 1 }}
            </span>
            <h3 class="text-base leading-snug font-medium">{{ step }}</h3>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
