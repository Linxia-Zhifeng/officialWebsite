<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useAttrs } from 'vue'
import { cn } from '@/lib/utils'

defineOptions({ inheritAttrs: false })

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
const model = defineModel<string | undefined>()
const attrs = useAttrs()
</script>

<template>
  <textarea
    v-bind="attrs"
    v-model="model"
    :class="
      cn(
        'flex min-h-32 w-full rounded-md border border-input bg-black/20 px-4 py-3 text-sm leading-relaxed text-foreground transition-colors outline-none placeholder:text-muted-foreground/70 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/25 disabled:cursor-not-allowed disabled:opacity-50',
        props.class
      )
    "
  />
</template>
