import * as React from 'react'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'violet' | 'cyan' | 'success' | 'warning' | 'error'
  removable?: boolean
  onRemove?: () => void
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', removable, onRemove, ...props }, ref) => {
    const variants = {
      default: 'bg-surface-elevated text-text-secondary',
      violet: 'bg-violet/20 text-violet',
      cyan: 'bg-cyan/20 text-cyan',
      success: 'bg-success/20 text-success',
      warning: 'bg-warning/20 text-warning',
      error: 'bg-error/20 text-error',
    }

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
          variants[variant],
          className
        )}
        {...props}
      >
        {props.children}
        {removable && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onRemove?.()
            }}
            className="ml-0.5 hover:text-text-primary"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </span>
    )
  }
)
Badge.displayName = 'Badge'

export { Badge }
