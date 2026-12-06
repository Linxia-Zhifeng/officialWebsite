import { describe, expect, it } from 'vitest'
import { shallowMount } from '@vue/test-utils'
import HomePage from '../pages/HomePage.vue'

describe('HomePage', () => {
  it('渲染单页网站的全部区块', () => {
    const wrapper = shallowMount(HomePage)

    const sections = [
      'hero-section-stub',
      'stats-band-stub',
      'advantages-section-stub',
      'services-section-stub',
      'capabilities-section-stub',
      'process-section-stub',
      'cases-section-stub',
      'about-section-stub',
      'cta-section-stub',
      'contact-section-stub'
    ]

    sections.forEach((selector) => {
      expect(wrapper.find(selector).exists(), `${selector} should render`).toBe(true)
    })
  })
})
