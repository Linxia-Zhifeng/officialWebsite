<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import SectionHeading from './SectionHeading.vue'

const { t, tm, locale } = useI18n()

interface CaseDetail {
  id: number
  title: string
  industry: string
  industryKey: string
  result: string
  desc: string
  tags: string[]
}

interface CaseFilter {
  key: string
  label: string
}

const items = computed(() => {
  void locale.value
  return tm('cases.detailItems') as unknown as CaseDetail[]
})

const filters = computed(() => {
  void locale.value
  return tm('cases.filters') as unknown as CaseFilter[]
})

const active = ref('all')
const filtered = computed(() =>
  active.value === 'all'
    ? items.value
    : items.value.filter((item) => item.industryKey === active.value)
)
</script>

<template>
  <section id="cases" class="relative border-b border-border py-20 md:py-28">
    <div class="neo-container">
      <SectionHeading
        :eyebrow="t('home.casesEyebrow')"
        :title="t('cases.title')"
        :description="t('cases.subtitle')"
      />

      <div class="mt-8 flex flex-wrap gap-2" data-reveal>
        <Button
          v-for="filter in filters"
          :key="filter.key"
          size="sm"
          :variant="active === filter.key ? 'accent' : 'outline'"
          @click="active = filter.key"
        >
          {{ filter.label }}
        </Button>
      </div>

      <div class="mt-10 grid gap-px bg-border md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="(item, index) in filtered"
          :key="item.id"
          class="group flex min-h-[22rem] flex-col gap-6 bg-background p-7 transition-colors hover:bg-accent/[0.03] md:p-8"
          data-reveal
          :data-reveal-delay="index * 0.04"
        >
          <div class="flex items-center justify-between">
            <Badge variant="outline">{{ item.industry }}</Badge>
            <span class="font-mono text-[10px] text-accent/40">
              CASE {{ String(item.id).padStart(2, '0') }}
            </span>
          </div>

          <div class="flex flex-col gap-3">
            <h3 class="text-xl font-semibold tracking-tight md:text-2xl">{{ item.title }}</h3>
            <p class="text-sm leading-relaxed text-muted-foreground">{{ item.desc }}</p>
          </div>

          <div class="mt-auto flex flex-col gap-4">
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tag in item.tags"
                :key="tag"
                class="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-muted-foreground"
              >
                {{ tag }}
              </span>
            </div>
            <p class="border-t border-border pt-4 text-sm font-medium text-accent">
              {{ item.result }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
