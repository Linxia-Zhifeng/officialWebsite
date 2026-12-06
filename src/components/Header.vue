<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowUpRight, Menu } from 'lucide-vue-next'
import LogoMark from './LogoMark.vue'
import { Button } from './ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet'
import { setLocale } from '@/locales'
import { cn } from '@/lib/utils'

const { t, locale } = useI18n()

const navItems = [
  { href: '#top', label: 'nav.home' },
  { href: '#services', label: 'nav.services' },
  { href: '#capabilities', label: 'nav.capabilities' },
  { href: '#cases', label: 'nav.cases' },
  { href: '#about', label: 'nav.about' },
  { href: '#contact', label: 'nav.contact' }
] as const

const scrolled = ref(false)
const menuOpen = ref(false)
const isZh = computed(() => locale.value === 'zh')

function onScroll() {
  scrolled.value = window.scrollY > 12
}

function switchLocale(next: string) {
  if (next === locale.value) return
  setLocale(next)
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header
    :class="
      cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300',
        scrolled
          ? 'border-border bg-background/85 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      )
    "
  >
    <div class="neo-container flex h-[var(--header-height)] items-center justify-between gap-6">
      <a href="#top" class="group flex items-center gap-3 text-accent" aria-label="林下之风科技">
        <LogoMark :size="30" />
        <span class="flex flex-col leading-none">
          <span class="text-[13px] font-semibold tracking-[0.2em] text-foreground">LINXIAFENG</span>
          <span class="mt-1.5 font-mono text-[9px] tracking-[0.28em] text-muted-foreground">
            林下之风科技
          </span>
        </span>
      </a>

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Primary">
        <a
          v-for="(item, index) in navItems"
          :key="item.href"
          :href="item.href"
          class="group flex items-center gap-1.5 px-3 py-2 font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground transition-colors hover:text-foreground"
        >
          <span class="text-[9px] text-accent/40">0{{ index + 1 }}</span>
          {{ t(item.label) }}
        </a>
      </nav>

      <div class="flex items-center gap-2">
        <div class="hidden items-center rounded-full border border-border p-0.5 sm:flex">
          <button
            type="button"
            :class="
              cn(
                'rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider transition-colors',
                isZh ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground'
              )
            "
            @click="switchLocale('zh')"
          >
            中
          </button>
          <button
            type="button"
            :class="
              cn(
                'rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider transition-colors',
                !isZh ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground'
              )
            "
            @click="switchLocale('en')"
          >
            EN
          </button>
        </div>

        <Button as-child size="sm" class="hidden sm:inline-flex">
          <a href="#contact">
            {{ t('nav.consult') }}
            <ArrowUpRight />
          </a>
        </Button>

        <Button
          variant="outline"
          size="icon"
          class="lg:hidden"
          :aria-label="t('ui.openMenu')"
          @click="menuOpen = true"
        >
          <Menu />
        </Button>
      </div>
    </div>

    <Sheet v-model:open="menuOpen">
      <SheetContent class="lg:hidden">
        <SheetHeader>
          <SheetTitle class="font-mono text-xs tracking-[0.24em] uppercase">
            {{ t('ui.menu') }}
          </SheetTitle>
        </SheetHeader>

        <nav class="flex flex-col" aria-label="Mobile">
          <a
            v-for="(item, index) in navItems"
            :key="item.href"
            :href="item.href"
            class="flex items-center justify-between border-b border-border py-4 text-lg text-foreground transition-colors hover:text-accent"
            @click="menuOpen = false"
          >
            <span>{{ t(item.label) }}</span>
            <span class="font-mono text-[10px] tracking-[0.2em] text-accent/50">
              0{{ index + 1 }}
            </span>
          </a>
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            :class="
              cn(
                'rounded-full border px-4 py-1.5 font-mono text-[11px] transition-colors',
                isZh ? 'border-accent bg-accent text-accent-foreground' : 'border-border text-muted-foreground'
              )
            "
            @click="switchLocale('zh')"
          >
            中文
          </button>
          <button
            type="button"
            :class="
              cn(
                'rounded-full border px-4 py-1.5 font-mono text-[11px] transition-colors',
                !isZh ? 'border-accent bg-accent text-accent-foreground' : 'border-border text-muted-foreground'
              )
            "
            @click="switchLocale('en')"
          >
            English
          </button>
        </div>

        <Button as-child class="w-full">
          <a href="#contact" @click="menuOpen = false">
            {{ t('nav.consult') }}
            <ArrowUpRight />
          </a>
        </Button>
      </SheetContent>
    </Sheet>
  </header>
</template>
