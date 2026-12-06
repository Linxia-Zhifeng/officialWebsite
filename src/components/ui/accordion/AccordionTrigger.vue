<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { AccordionHeader, AccordionTrigger, type AccordionTriggerProps, useForwardProps } from 'reka-ui'
import { ChevronDown } from 'lucide-vue-next'
import { computed } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<AccordionTriggerProps & { class?: HTMLAttributes['class'] }>()

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props
  return delegated
})

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <AccordionHeader class="flex">
    <AccordionTrigger
      v-bind="forwardedProps"
      :class="
        cn(
          'flex flex-1 items-center justify-between gap-4 py-5 text-left text-base font-medium text-foreground transition-colors outline-none hover:text-accent focus-visible:text-accent [&[data-state=open]>svg]:rotate-180',
          props.class
        )
      "
    >
      <slot />
      <ChevronDown
        class="size-4 shrink-0 text-accent transition-transform duration-300"
        aria-hidden="true"
      />
    </AccordionTrigger>
  </AccordionHeader>
</template>
