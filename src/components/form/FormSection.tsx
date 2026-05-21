import type { ReactNode } from 'react'

interface FormSectionProps {
  title: string
  description?: string
  defaultOpen?: boolean
  children: ReactNode
}

export const FormSection = ({
  title,
  description,
  defaultOpen = false,
  children,
}: FormSectionProps) => (
  <details
    className="group rounded-2xl border border-white/10 bg-panel/70 p-4 shadow-panel"
    open={defaultOpen}
  >
    <summary className="flex cursor-pointer items-center justify-between gap-4">
      <div>
        <h3 className="text-base font-semibold text-ink">{title}</h3>
        {description ? <p className="text-xs text-muted">{description}</p> : null}
      </div>
      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-sm text-muted transition group-open:rotate-90">
        &gt;
      </span>
    </summary>
    <div className="mt-4 animate-fade-in space-y-4">{children}</div>
  </details>
)
