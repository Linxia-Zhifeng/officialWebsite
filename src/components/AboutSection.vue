<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'

const { t, tm, locale } = useI18n()

interface ValueItem {
  icon: string
  title: string
  desc: string
}

interface TimelineItem {
  year: string
  title: string
  desc: string
}

const values = computed(() => {
  void locale.value
  return tm('about.values') as unknown as ValueItem[]
})

const timeline = computed(() => {
  void locale.value
  return tm('about.timeline') as unknown as TimelineItem[]
})
</script>

<template>
  <section id="about" class="relative overflow-hidden border-b border-border py-20 md:py-28">
    <div class="neo-orb -left-24 top-24 size-80 opacity-30" aria-hidden="true" />
    <div class="neo-container relative">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <SectionHeading
            :eyebrow="t('home.aboutEyebrow')"
            :title="t('about.title')"
            :description="t('about.p2')"
          />
          <p class="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground" data-reveal>
            {{ t('about.p3') }}
          </p>
        </div>

        <div class="lg:col-span-5">
          <div class="neo-panel-strong rounded-xl" data-reveal>
            <div class="flex items-center justify-between border-b border-border px-6 py-4">
              <span class="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
                Company Manifest
              </span>
              <span class="size-1.5 rotate-45 bg-accent" />
            </div>
            <dl class="divide-y divide-border">
              <div class="flex items-center justify-between px-6 py-5">
                <dt class="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">Founded</dt>
                <dd class="text-sm font-medium">2018</dd>
              </div>
              <div class="flex items-center justify-between px-6 py-5">
                <dt class="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">Team</dt>
                <dd class="text-sm font-medium">30+</dd>
              </div>
              <div class="flex items-center justify-between px-6 py-5">
                <dt class="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">Clients</dt>
                <dd class="text-sm font-medium">100+</dd>
              </div>
              <div class="flex items-center justify-between px-6 py-5">
                <dt class="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">Base</dt>
                <dd class="text-sm font-medium">Beijing, CN</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div class="mt-16">
        <h3 class="text-xl font-semibold tracking-tight md:text-2xl" data-reveal>
          {{ t('about.valuesTitle') }}
        </h3>
        <div class="mt-8 grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-4">
          <article
            v-for="value in values"
            :key="value.title"
            class="flex flex-col gap-4 bg-background p-7"
            data-reveal
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="size-6 text-accent"
              aria-hidden="true"
            >
              <path :d="value.icon" />
            </svg>
            <h4 class="text-lg font-semibold">{{ value.title }}</h4>
            <p class="text-sm leading-relaxed text-muted-foreground">{{ value.desc }}</p>
          </article>
        </div>
      </div>

      <div class="mt-16">
        <h3 class="text-xl font-semibold tracking-tight md:text-2xl" data-reveal>
          {{ t('about.timelineTitle') }}
        </h3>
        <div class="mt-6 flex flex-col">
          <div
            v-for="(item, index) in timeline"
            :key="item.year"
            class="grid gap-4 border-t border-border py-8 md:grid-cols-[10rem_1fr_1.4fr] md:items-baseline md:gap-8"
            data-reveal
            :data-reveal-delay="index * 0.05"
          >
            <span class="font-mono text-3xl font-medium tracking-[-0.03em] text-accent md:text-4xl">
              {{ item.year }}
            </span>
            <span class="text-lg font-semibold">{{ item.title }}</span>
            <p class="text-sm leading-relaxed text-muted-foreground">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
