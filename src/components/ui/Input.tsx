import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, error, className = '', id, ...props }, ref) => {
    const inputId = id ?? useId()

    return (
      <label className="flex flex-col gap-2 text-sm text-muted" htmlFor={inputId}>
        <span className="font-medium text-ink">{label}</span>
        <input
          ref={ref}
          id={inputId}
          className={`w-full rounded-lg border border-white/10 bg-panel px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring/40 ${className}`}
          {...props}
        />
        {hint && !error ? <span className="text-xs text-muted">{hint}</span> : null}
        {error ? <span className="text-xs text-red-400">{error}</span> : null}
      </label>
    )
  },
)

Input.displayName = 'Input'
