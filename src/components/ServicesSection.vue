<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'

const { t, tm, locale } = useI18n()

interface ServiceItem {
  title: string
  desc: string
}

const items = computed(() => {
  void locale.value
  return tm('services.items') as unknown as ServiceItem[]
})
</script>

<template>
  <section id="services" class="relative border-b border-border py-20 md:py-28">
    <div class="neo-container">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <div class="lg:sticky lg:top-28">
            <SectionHeading
              :eyebrow="t('home.servicesEyebrow')"
              :title="t('services.title')"
              :description="t('services.subtitle')"
            />
          </div>
        </div>

        <div class="lg:col-span-7">
          <div
            v-for="(item, index) in items"
            :key="item.title"
            class="grid grid-cols-[auto_1fr] items-start gap-5 border-t border-border py-8 first:border-t-0 md:gap-8"
            data-reveal
          >
            <span class="pt-1.5 font-mono text-[10px] tracking-[0.2em] text-accent/50">
              0{{ index + 1 }}
            </span>
            <div class="flex flex-col gap-3">
              <h3 class="text-xl font-semibold tracking-tight md:text-2xl">
                {{ item.title }}
              </h3>
              <p class="max-w-xl text-sm leading-relaxed text-muted-foreground">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
