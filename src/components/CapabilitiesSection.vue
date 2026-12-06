<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'

const { t, tm, locale } = useI18n()

interface CapabilityItem {
  title: string
  desc: string
  items: string[]
}

const items = computed(() => {
  void locale.value
  return tm('capabilities.items') as unknown as CapabilityItem[]
})

const marquee = computed(() => {
  void locale.value
  const stackItems = tm('stack.items') as unknown as string[]
  return [...stackItems, ...stackItems]
})
</script>

<template>
  <section id="capabilities" class="relative border-b border-border py-20 md:py-28">
    <div class="neo-container">
      <SectionHeading
        :eyebrow="t('home.stackEyebrow')"
        :title="t('capabilities.title')"
        :description="t('capabilities.subtitle')"
      />

      <div class="mt-14 grid gap-px bg-border md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="(item, index) in items"
          :key="item.title"
          class="flex flex-col gap-6 bg-background p-7 md:p-8"
          data-reveal
          :data-reveal-delay="index * 0.04"
        >
          <div class="flex items-center justify-between">
            <span class="font-mono text-[10px] tracking-[0.24em] text-accent">
              MODULE 0{{ index + 1 }}
            </span>
            <span class="size-1.5 rotate-45 bg-accent/50" />
          </div>
          <div class="flex flex-col gap-3">
            <h3 class="text-xl font-semibold tracking-tight md:text-2xl">{{ item.title }}</h3>
            <p class="text-sm leading-relaxed text-muted-foreground">{{ item.desc }}</p>
          </div>
          <ul class="mt-auto flex flex-col gap-2 border-t border-border pt-5">
            <li
              v-for="entry in item.items"
              :key="entry"
              class="flex items-center gap-2.5 text-xs text-foreground/70"
            >
              <span class="font-mono text-accent">+</span>
              {{ entry }}
            </li>
          </ul>
        </article>
      </div>

      <div class="mt-10 overflow-hidden border-y border-border bg-deep py-5">
        <div class="neo-marquee items-center gap-10 pr-10">
          <span
            v-for="(item, index) in marquee"
            :key="`${item}-${index}`"
            class="flex items-center gap-10 font-mono text-xs tracking-[0.18em] text-muted-foreground/60 uppercase"
          >
            {{ item }}
            <span class="size-1 rotate-45 bg-accent/50" />
          </span>
        </div>
      </div>

      <div class="neo-panel neo-glow-border mt-10 overflow-hidden rounded-xl">
        <div class="flex items-center gap-2 border-b border-border px-5 py-3">
          <span class="size-2 rounded-full bg-accent/70" />
          <span class="size-2 rounded-full bg-foreground/15" />
          <span class="size-2 rounded-full bg-foreground/15" />
          <span class="ml-2 font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
            stack.config.ts
          </span>
        </div>
        <pre
          class="overflow-x-auto p-6 font-mono text-xs leading-7 text-muted-foreground md:p-8"
        ><code><span class="text-accent">const</span> stack = {
  frontend: [<span class="text-foreground">'Vue 3'</span>, <span class="text-foreground">'TypeScript'</span>, <span class="text-foreground">'Vite'</span>],
  ui:       [<span class="text-foreground">'shadcn-vue'</span>, <span class="text-foreground">'Tailwind CSS'</span>],
  motion:   [<span class="text-foreground">'GSAP'</span>, <span class="text-foreground">'ScrollTrigger'</span>, <span class="text-foreground">'Three.js'</span>],
  backend:  [<span class="text-foreground">'Node.js'</span>, <span class="text-foreground">'Python'</span>, <span class="text-foreground">'PostgreSQL'</span>],
  delivery: [<span class="text-foreground">'Docker'</span>, <span class="text-foreground">'CI/CD'</span>, <span class="text-foreground">'Observability'</span>],
}</code></pre>
      </div>
    </div>
  </section>
</template>
