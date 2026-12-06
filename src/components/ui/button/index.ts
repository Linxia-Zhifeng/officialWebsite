import { cva, type VariantProps } from 'class-variance-authority'

export { default as Button } from './Button.vue'

/*
 * 按钮不使用渐变与阴影，保持 Neo-Tech 的克制与锐利。
 */
export const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-brand-bright hover:text-accent-foreground',
        accent: 'bg-accent text-accent-foreground hover:bg-brand-bright',
        outline:
          'border border-border bg-transparent text-foreground hover:border-accent/60 hover:bg-accent/10 hover:text-accent',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-surface-2',
        ghost: 'text-foreground/80 hover:bg-foreground/5 hover:text-foreground',
        link: 'text-accent underline-offset-4 hover:underline',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-12 rounded-md px-7 text-base',
        icon: 'size-10'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }
  }
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
