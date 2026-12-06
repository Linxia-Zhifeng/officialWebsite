<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { AccordionContent, type AccordionContentProps, useForwardProps } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<AccordionContentProps & { class?: HTMLAttributes['class'] }>()

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props
  return delegated
})

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <AccordionContent v-bind="forwardedProps" class="overflow-hidden">
    <div :class="cn('pb-5 text-sm leading-relaxed text-muted-foreground', props.class)">
      <slot />
    </div>
  </AccordionContent>
</template>
