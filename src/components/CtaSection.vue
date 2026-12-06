<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowUpRight } from 'lucide-vue-next'
import { Button } from './ui/button'

const { t } = useI18n()
</script>

<template>
  <section class="relative overflow-hidden border-b border-border py-20 md:py-28">
    <div class="neo-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
    <div class="neo-orb left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 opacity-40" aria-hidden="true" />

    <div class="neo-container relative">
      <div class="neo-panel-strong neo-glow-border relative overflow-hidden rounded-2xl px-6 py-14 md:px-14 md:py-20">
        <div class="relative flex flex-col items-start gap-8 md:items-center md:text-center">
          <span class="neo-eyebrow" data-reveal>{{ t('cta.eyebrow') }}</span>
          <h2 class="max-w-3xl text-4xl leading-[1.02] font-semibold tracking-[-0.045em] md:text-6xl" data-reveal>
            {{ t('cta.title') }}
          </h2>
          <p class="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg" data-reveal>
            {{ t('cta.desc') }}
          </p>
          <div class="flex flex-wrap items-center gap-3" data-reveal>
            <Button as-child size="lg">
              <a href="#contact">
                {{ t('cta.button') }}
                <ArrowUpRight />
              </a>
            </Button>
            <Button as-child variant="outline" size="lg">
              <a href="#services">{{ t('cta.secondary') }}</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
