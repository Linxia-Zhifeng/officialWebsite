import { cva, type VariantProps } from 'class-variance-authority'

export { default as Badge } from './Badge.vue'

export const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] whitespace-nowrap transition-colors',
  {
    variants: {
      variant: {
        default: 'border-accent/30 bg-accent/10 text-accent',
        outline: 'border-border text-muted-foreground',
        solid: 'border-transparent bg-accent text-accent-foreground',
        subtle: 'border-transparent bg-white/5 text-foreground/70'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
)

export type BadgeVariants = VariantProps<typeof badgeVariants>
