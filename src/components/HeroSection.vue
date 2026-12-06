<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import gsap from 'gsap'
import NeoTechScene from './NeoTechScene.vue'
import { Badge } from './ui/badge'
import { Button } from './ui/button'

const { t, tm, locale } = useI18n()
const root = ref<HTMLElement | null>(null)

let context: gsap.Context | undefined

const marquee = computed(() => {
  void locale.value
  const items = tm('hero.marquee') as unknown as string[]
  return [...items, ...items]
})

const hud = computed(() => {
  void locale.value
  return tm('hero.hud') as unknown as string[]
})

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  context = gsap.context(() => {
    const timeline = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } })

    timeline
      .from('[data-hero="eyebrow"]', { y: 18, opacity: 0, duration: 0.8 })
      .from(
        '[data-hero="title"] span',
        { y: 90, opacity: 0, stagger: 0.12, duration: 1.15 },
        '-=0.55'
      )
      .from('[data-hero="copy"]', { y: 24, opacity: 0 }, '-=0.8')
      .from('[data-hero="actions"] > *', { y: 18, opacity: 0, stagger: 0.08 }, '-=0.72')
      .from('[data-hero="meta"] > *', { opacity: 0, stagger: 0.06, duration: 0.7 }, '-=0.6')
  }, root.value ?? undefined)
})

onBeforeUnmount(() => {
  context?.revert()
})
</script>

<template>
  <section
    id="top"
    ref="root"
    class="relative flex min-h-svh flex-col overflow-hidden pt-[var(--header-height)]"
  >
    <div class="neo-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
    <div class="neo-orb -right-24 top-10 size-[28rem] opacity-60" aria-hidden="true" />
    <div class="neo-orb -left-40 bottom-0 size-[24rem] opacity-25" aria-hidden="true" />

    <div
      class="absolute top-[var(--header-height)] bottom-0 -right-[18%] w-[115%] opacity-45 sm:-right-[8%] sm:w-[95%] lg:right-0 lg:w-[58%] lg:opacity-100"
      aria-hidden="true"
    >
      <NeoTechScene />
    </div>

    <div
      class="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-l from-transparent via-transparent to-background lg:block"
      aria-hidden="true"
    />

    <div class="neo-container relative z-10 flex flex-1 flex-col justify-center py-16 md:py-20">
      <div class="max-w-3xl">
        <div data-hero="eyebrow" class="flex flex-wrap items-center gap-4">
          <Badge variant="default">
            <span class="size-1.5 rounded-full bg-accent" />
            {{ t('hero.badge') }}
          </Badge>
          <span class="font-mono text-[10px] tracking-[0.24em] text-muted-foreground/70">
            EST. 2018 / BEIJING
          </span>
        </div>

        <h1
          data-hero="title"
          class="neo-title mt-8 text-foreground"
          :aria-label="`${t('hero.line1')}${t('hero.line2')}`"
        >
          <span class="block overflow-hidden">{{ t('hero.line1') }}</span>
          <span class="text-gradient-green neo-italic block overflow-hidden">
            {{ t('hero.line2') }}
          </span>
        </h1>

        <p
          data-hero="copy"
          class="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          {{ t('hero.subtitle') }}
        </p>

        <div data-hero="actions" class="mt-10 flex flex-wrap items-center gap-3">
          <Button as-child size="lg">
            <a href="#contact">
              {{ t('hero.primary') }}
              <ArrowUpRight />
            </a>
          </Button>
          <Button as-child variant="outline" size="lg">
            <a href="#cases">
              {{ t('hero.secondary') }}
              <ArrowRight />
            </a>
          </Button>
        </div>

        <div
          data-hero="meta"
          class="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase"
        >
          <span class="flex items-center gap-2 text-accent">
            <span class="size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
            {{ t('hero.status') }}
          </span>
          <span>VUE 3 + TYPESCRIPT</span>
          <span>CLOUD NATIVE</span>
          <span>AI READY</span>
        </div>
      </div>

      <div
        class="pointer-events-none absolute right-8 bottom-28 hidden flex-col items-end gap-3 text-right xl:flex"
        aria-hidden="true"
      >
        <span
          v-for="(item, index) in hud"
          :key="item"
          class="flex items-center gap-3 font-mono text-[9px] tracking-[0.22em] text-muted-foreground/60 uppercase"
        >
          {{ item }}
          <span class="h-px w-8 bg-accent/30" />
          <span class="text-accent/70">0{{ index + 1 }}</span>
        </span>
      </div>
    </div>

    <div class="relative z-10 border-y border-border bg-background/50 backdrop-blur-sm">
      <div class="flex overflow-hidden py-3">
        <div class="neo-marquee items-center gap-10 pr-10">
          <span
            v-for="(item, index) in marquee"
            :key="`${item}-${index}`"
            class="flex items-center gap-10 font-mono text-[10px] tracking-[0.26em] text-muted-foreground uppercase"
          >
            {{ item }}
            <span class="size-1 rotate-45 bg-accent/60" />
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
