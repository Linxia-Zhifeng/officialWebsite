<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Mail, MapPin, Phone } from 'lucide-vue-next'
import LogoMark from './LogoMark.vue'

const { t } = useI18n()

const links = [
  { href: '#services', label: 'nav.services' },
  { href: '#capabilities', label: 'nav.capabilities' },
  { href: '#cases', label: 'nav.cases' },
  { href: '#about', label: 'nav.about' },
  { href: '#contact', label: 'nav.contact' }
] as const
</script>

<template>
  <footer class="relative overflow-hidden border-t border-border bg-deep">
    <div class="neo-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
    <div class="neo-orb -left-32 bottom-0 size-96 opacity-30" aria-hidden="true" />

    <div class="neo-container relative py-16 md:py-20">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="flex flex-col gap-6 lg:col-span-5">
          <div class="flex items-center gap-3 text-accent">
            <LogoMark :size="34" />
            <div class="flex flex-col leading-none">
              <span class="text-sm font-semibold tracking-[0.2em] text-foreground">LINXIAFENG</span>
              <span class="mt-1.5 font-mono text-[9px] tracking-[0.28em] text-muted-foreground">
                林下之风科技
              </span>
            </div>
          </div>
          <p class="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {{ t('footer.slogan') }}
          </p>
          <div class="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
            <span class="relative flex size-2">
              <span class="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span class="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            All systems operational
          </div>
        </div>

        <div class="flex flex-col gap-4 lg:col-span-3">
          <h3 class="font-mono text-[10px] tracking-[0.24em] text-muted-foreground uppercase">
            {{ t('footer.quickNav') }}
          </h3>
          <nav class="flex flex-col gap-3" aria-label="Footer">
            <a
              v-for="link in links"
              :key="link.href"
              :href="link.href"
              class="w-fit text-sm text-foreground/70 transition-colors hover:text-accent"
            >
              {{ t(link.label) }}
            </a>
          </nav>
        </div>

        <div class="flex flex-col gap-4 lg:col-span-4">
          <h3 class="font-mono text-[10px] tracking-[0.24em] text-muted-foreground uppercase">
            {{ t('footer.contactUs') }}
          </h3>
          <ul class="flex flex-col gap-3 text-sm text-foreground/70">
            <li class="flex items-start gap-3">
              <Mail class="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{{ t('contact.emailValue') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <Phone class="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{{ t('contact.telValue') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <MapPin class="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{{ t('contact.addressValue') }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="neo-hairline my-10" />

      <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p class="font-mono text-[10px] tracking-[0.14em] text-muted-foreground">
          {{ t('footer.copyright') }}
        </p>
        <p class="font-mono text-[10px] tracking-[0.14em] text-muted-foreground/70">
          Vue 3 · shadcn-vue · GSAP · Three.js
        </p>
        <p class="font-mono text-[10px] tracking-[0.14em] text-muted-foreground/70">
          {{ t('footer.icp') }}
        </p>
      </div>
    </div>

    <div
      class="pointer-events-none select-none overflow-hidden border-t border-border/60 px-6 pt-6 pb-0"
      aria-hidden="true"
    >
      <div
        class="neo-container -mb-4 text-[18vw] leading-none font-semibold tracking-[-0.06em] text-foreground/[0.035] md:-mb-10"
      >
        LINXIAFENG
      </div>
    </div>
  </footer>
</template>
