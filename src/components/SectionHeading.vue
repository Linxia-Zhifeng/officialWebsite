<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

interface Props {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  align: 'left'
})
</script>

<template>
  <div
    :class="
      cn(
        'flex flex-col gap-5',
        props.align === 'center' ? 'items-center text-center' : 'items-start text-left',
        props.class
      )
    "
  >
    <span v-if="eyebrow" class="neo-eyebrow" data-reveal>{{ eyebrow }}</span>
    <h2 class="neo-section-title max-w-3xl" data-reveal data-reveal-delay="0.05">
      {{ title }}
    </h2>
    <p
      v-if="description"
      class="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
      data-reveal
      data-reveal-delay="0.1"
    >
      {{ description }}
    </p>
    <slot />
  </div>
</template>
