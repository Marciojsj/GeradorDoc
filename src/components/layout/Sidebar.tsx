import type { ReactNode } from 'react'
import { Button } from '../ui/Button'
import type { ReadmeTemplate } from '../../types/readme.types'

interface SidebarProps {
  templates: ReadmeTemplate[]
  onTemplateSelect: (id: string) => void
  actions: ReactNode
  children: ReactNode
}

export const Sidebar = ({ templates, onTemplateSelect, actions, children }: SidebarProps) => (
  <aside className="flex flex-col gap-6">
    <section className="rounded-2xl border border-white/10 bg-panel/70 p-4 shadow-panel">
      <p className="text-xs uppercase tracking-[0.4em] text-muted">Templates</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {templates.map((template) => (
          <Button
            key={template.id}
            variant="secondary"
            size="sm"
            onClick={() => onTemplateSelect(template.id)}
          >
            {template.label}
          </Button>
        ))}
      </div>
    </section>
    <section className="rounded-2xl border border-white/10 bg-panel/70 p-4 shadow-panel">
      <p className="text-xs uppercase tracking-[0.4em] text-muted">Acoes</p>
      <div className="mt-3 flex flex-nowrap gap-2 overflow-x-auto">{actions}</div>
    </section>
    <section className="flex flex-col gap-4">{children}</section>
  </aside>
)
