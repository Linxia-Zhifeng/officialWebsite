import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
  ScrollTrigger.config({ ignoreMobileResize: true })
}

export type RevealDirection = 'up' | 'left' | 'right' | 'scale'

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * 扫描页面中带 data-reveal 的元素，用 GSAP + ScrollTrigger 播放入场动画。
 * data-reveal 可选值：up（默认）/ left / right / scale
 * data-reveal-delay 可选：秒
 */
export function scanReveals(root: ParentNode = document) {
  if (typeof window === 'undefined') return

  const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]')).filter(
    (el) => el.dataset.revealed !== 'true'
  )

  if (prefersReducedMotion()) {
    elements.forEach((el) => {
      el.style.opacity = '1'
      el.style.transform = 'none'
    })
    return
  }

  elements.forEach((el, index) => {
    el.dataset.revealed = 'true'
    const direction = (el.dataset.reveal || 'up') as RevealDirection
    const delay = Number(el.dataset.revealDelay ?? 0) + Math.min(index % 5, 4) * 0.04

    const from: gsap.TweenVars = { opacity: 0, y: 40 }
    if (direction === 'left') {
      from.x = -56
      from.y = 0
    }
    if (direction === 'right') {
      from.x = 56
      from.y = 0
    }
    if (direction === 'scale') {
      from.scale = 0.92
      from.y = 20
    }

    gsap.fromTo(el, from, {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      duration: 1,
      ease: 'power3.out',
      delay,
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true
      }
    })
  })

  ScrollTrigger.refresh()
}

/** 路由切换后重新计算触发位置 */
export function refreshReveals() {
  if (typeof window === 'undefined') return
  ScrollTrigger.refresh()
}

/** 组件内使用：挂载后扫描一次 */
export function useScrollAnimation() {
  let frame = 0
  if (typeof window !== 'undefined') {
    frame = window.requestAnimationFrame(() => scanReveals())
  }

  return () => {
    if (frame) window.cancelAnimationFrame(frame)
  }
}
