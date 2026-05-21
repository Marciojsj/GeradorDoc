import { forwardRef, useId } from 'react'
import type { SelectHTMLAttributes } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  hint?: string
  error?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, hint, error, className = '', id, children, ...props }, ref) => {
    const selectId = id ?? useId()

    return (
      <label className="flex flex-col gap-2 text-sm text-muted" htmlFor={selectId}>
        <span className="font-medium text-ink">{label}</span>
        <select
          ref={ref}
          id={selectId}
          className={`w-full rounded-lg border border-white/10 bg-panel px-3 py-2 text-sm text-ink focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring/40 ${className}`}
          {...props}
        >
          {children}
        </select>
        {hint && !error ? <span className="text-xs text-muted">{hint}</span> : null}
        {error ? <span className="text-xs text-red-400">{error}</span> : null}
      </label>
    )
  },
)

Select.displayName = 'Select'
