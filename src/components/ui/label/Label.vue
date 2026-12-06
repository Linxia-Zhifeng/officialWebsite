<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Label, type LabelProps } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps<LabelProps & { class?: HTMLAttributes['class'] }>()
</script>

<template>
  <Label
    :class="
      cn(
        'flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground',
        props.class
      )
    "
  >
    <slot />
  </Label>
</template>
