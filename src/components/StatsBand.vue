<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import gsap from 'gsap'

const { t } = useI18n()
const root = ref<HTMLElement | null>(null)

const stats = [
  { value: 100, suffix: '+', labelKey: 'stats.clients', code: '01' },
  { value: 30, suffix: '+', labelKey: 'stats.team', code: '02' },
  { value: 8, suffix: 'Y', labelKey: 'stats.years', code: '03' },
  { value: 98, suffix: '%', labelKey: 'stats.delivery', code: '04' }
]

let tweens: gsap.core.Tween[] = []

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const nodes = root.value?.querySelectorAll<HTMLElement>('[data-counter]') ?? []

  nodes.forEach((node) => {
    const end = Number(node.dataset.counter ?? 0)
    if (reduced) {
      node.textContent = String(end)
      return
    }

    const state = { value: 0 }
    const tween = gsap.to(state, {
      value: end,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: node, start: 'top 92%', once: true },
      onUpdate: () => {
        node.textContent = String(Math.round(state.value))
      }
    })
    tweens.push(tween)
  })
})

onBeforeUnmount(() => {
  tweens.forEach((tween) => {
    tween.scrollTrigger?.kill()
    tween.kill()
  })
  tweens = []
})
</script>

<template>
  <section ref="root" class="relative border-b border-border bg-deep">
    <div class="neo-container">
      <div class="grid grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(stat, index) in stats"
          :key="stat.labelKey"
          class="relative flex flex-col gap-3 border-border px-2 py-8 md:px-6 md:py-10"
          :class="[
            index !== stats.length - 1 ? 'lg:border-r' : '',
            index < 2 ? 'border-b lg:border-b-0' : '',
            index % 2 === 0 ? 'border-r lg:border-r' : ''
          ]"
          data-reveal
          :data-reveal-delay="index * 0.05"
        >
          <span class="font-mono text-[9px] tracking-[0.28em] text-accent/50">{{ stat.code }}</span>
          <div class="flex items-end gap-1.5">
            <span
              class="text-5xl leading-none font-semibold tracking-[-0.04em] text-foreground md:text-6xl"
            >
              <span :data-counter="stat.value">{{ stat.value }}</span>
            </span>
            <span class="pb-1 font-mono text-sm text-accent">{{ stat.suffix }}</span>
          </div>
          <span class="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
            {{ t(stat.labelKey) }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
