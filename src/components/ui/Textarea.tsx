import { forwardRef, useId } from 'react'
import type { TextareaHTMLAttributes } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  hint?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hint, error, className = '', id, ...props }, ref) => {
    const textareaId = id ?? useId()

    return (
      <label className="flex flex-col gap-2 text-sm text-muted" htmlFor={textareaId}>
        <span className="font-medium text-ink">{label}</span>
        <textarea
          ref={ref}
          id={textareaId}
          className={`min-h-[110px] w-full resize-y rounded-lg border border-white/10 bg-panel px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring/40 ${className}`}
          {...props}
        />
        {hint && !error ? <span className="text-xs text-muted">{hint}</span> : null}
        {error ? <span className="text-xs text-red-400">{error}</span> : null}
      </label>
    )
  },
)

Textarea.displayName = 'Textarea'
