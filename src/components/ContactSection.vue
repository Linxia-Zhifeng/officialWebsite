<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-vue-next'
import SectionHeading from './SectionHeading.vue'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'

const { t, tm, locale } = useI18n()

interface FaqItem {
  q: string
  a: string
}

const faqs = computed(() => {
  void locale.value
  return tm('contact.faqs') as unknown as FaqItem[]
})

const form = reactive({
  name: '',
  company: '',
  phone: '',
  message: ''
})
const submitted = ref(false)

function handleSubmit() {
  submitted.value = true
}
</script>

<template>
  <section id="contact" class="relative border-b border-border py-20 md:py-28">
    <div class="neo-orb -right-20 top-10 size-96 opacity-25" aria-hidden="true" />
    <div class="neo-container relative">
      <SectionHeading
        :eyebrow="t('home.contactEyebrow')"
        :title="t('contact.title')"
        :description="t('contact.subtitle')"
      />

      <div class="mt-12 grid gap-px bg-border lg:grid-cols-12">
        <div class="bg-background p-7 md:p-10 lg:col-span-7">
          <h3 class="text-2xl font-semibold tracking-tight">{{ t('contact.formTitle') }}</h3>
          <p class="mt-2 text-sm text-muted-foreground">{{ t('contact.subtitle') }}</p>

          <form class="mt-8 flex flex-col gap-5" @submit.prevent="handleSubmit">
            <div class="grid gap-5 sm:grid-cols-2">
              <div class="flex flex-col gap-2">
                <Label for="contact-name">{{ t('contact.name') }}</Label>
                <Input id="contact-name" v-model="form.name" required autocomplete="name" />
              </div>
              <div class="flex flex-col gap-2">
                <Label for="contact-company">{{ t('contact.company') }}</Label>
                <Input id="contact-company" v-model="form.company" autocomplete="organization" />
              </div>
            </div>

            <div class="flex flex-col gap-2">
              <Label for="contact-phone">{{ t('contact.phone') }}</Label>
              <Input id="contact-phone" v-model="form.phone" required autocomplete="tel" />
            </div>

            <div class="flex flex-col gap-2">
              <Label for="contact-message">{{ t('contact.message') }}</Label>
              <Textarea id="contact-message" v-model="form.message" required />
            </div>

            <div class="flex flex-wrap items-center gap-4">
              <Button type="submit" size="lg">
                {{ t('contact.submit') }}
                <Send />
              </Button>
              <p v-if="submitted" class="text-sm text-accent">{{ t('contact.success') }}</p>
            </div>
          </form>
        </div>

        <div class="flex flex-col gap-8 bg-deep p-7 md:p-10 lg:col-span-5">
          <div class="flex flex-col gap-2">
            <span class="font-mono text-[10px] tracking-[0.22em] text-accent uppercase">
              {{ t('contact.infoTitle') }}
            </span>
            <h3 class="text-2xl font-semibold tracking-tight">LINXIAFENG / BEIJING</h3>
          </div>

          <ul class="flex flex-col divide-y divide-border">
            <li class="flex items-start gap-4 py-4">
              <MapPin class="mt-0.5 size-4 shrink-0 text-accent" />
              <div class="flex flex-col gap-1">
                <span class="font-mono text-[9px] tracking-[0.18em] text-muted-foreground uppercase">
                  {{ t('contact.address') }}
                </span>
                <span class="text-sm">{{ t('contact.addressValue') }}</span>
              </div>
            </li>
            <li class="flex items-start gap-4 py-4">
              <Mail class="mt-0.5 size-4 shrink-0 text-accent" />
              <div class="flex flex-col gap-1">
                <span class="font-mono text-[9px] tracking-[0.18em] text-muted-foreground uppercase">
                  {{ t('contact.email') }}
                </span>
                <span class="text-sm">{{ t('contact.emailValue') }}</span>
              </div>
            </li>
            <li class="flex items-start gap-4 py-4">
              <Phone class="mt-0.5 size-4 shrink-0 text-accent" />
              <div class="flex flex-col gap-1">
                <span class="font-mono text-[9px] tracking-[0.18em] text-muted-foreground uppercase">
                  {{ t('contact.tel') }}
                </span>
                <span class="text-sm">{{ t('contact.telValue') }}</span>
              </div>
            </li>
          </ul>

          <div class="rounded-lg border border-border bg-background/40 p-5">
            <div class="flex items-center gap-2 text-accent">
              <Clock class="size-4" />
              <span class="font-mono text-[10px] tracking-[0.18em] uppercase">
                {{ t('contact.businessHours.title') }}
              </span>
            </div>
            <p class="mt-3 text-sm text-muted-foreground">{{ t('contact.businessHours.weekday') }}</p>
            <p class="text-sm text-muted-foreground">{{ t('contact.businessHours.saturday') }}</p>
          </div>
        </div>
      </div>

      <div class="mt-16 grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <h3 class="neo-section-title" data-reveal>{{ t('contact.faqsTitle') }}</h3>
        </div>
        <div class="lg:col-span-8">
          <Accordion type="single" collapsible class="w-full" data-reveal>
            <AccordionItem v-for="(faq, index) in faqs" :key="faq.q" :value="`item-${index}`">
              <AccordionTrigger>{{ faq.q }}</AccordionTrigger>
              <AccordionContent>{{ faq.a }}</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  </section>
</template>
