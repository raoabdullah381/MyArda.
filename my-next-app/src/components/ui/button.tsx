import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow hover:bg-primary/90',
        destructive:
          'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90',
        outline:
          'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
        secondary:
          'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
        login:
          'text-white bg-gradient-to-r from-purple-600 to-pink-600 font-normal',
        'hero-btn':
          'text-white text-sm bg-gradient-to-r from-purple-600 to-pink-600 font-normal',
        'hero-Secbtn':
          'text-white text-sm font-normal rounded-full bg-gradient-to-r from-purple-600 to-pink-600 font-normal',
        'listing-btn': 'bg-[#7C7C7B] text-white font-normal text-md rounded-md',
        'service-btn':
          'bg-gradient-to-r from-purple-600 to-pink-600 text-white font-normal text-md text-center shadow-[0_0_8px_4px_rgb(181,7,7,0.4)]',
        'seeker-btn':
          'bg-gradient-to-b from-[#7e4abc] to-[#6d2db6] text-white font-normal text-md text-center shadow-[2px_2px_6px_4px_rgb(0,0,0,0.2)]',
        'bookservice-btn':
          'bg-gradient-to-r from-purple-600 to-pink-600 text-white font-normal text-md text-center',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-7 pl-1 pr-3',
        small: 'py-0 px-4',
        lg: 'h-10 rounded-md px-8',
        icon: 'h-9 w-9',
        service_btn: 'h-7 px-6',
        bookservice_btn: 'h-7 px-6',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
