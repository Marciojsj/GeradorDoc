import type { ButtonHTMLAttributes } from 'react'

interface BadgeProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean
}

export const Badge = ({ selected, className = '', ...props }: BadgeProps) => (
  <button
    type="button"
    aria-pressed={selected}
    className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
      selected
        ? 'border-primary/60 bg-primary/20 text-ink'
        : 'border-white/10 bg-panel text-muted hover:text-ink'
    } ${className}`}
    {...props}
  />
)
