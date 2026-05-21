import { Button } from '../ui/Button'
import { MarkdownPreview } from '../preview/MarkdownPreview'
import type { PreviewMode } from '../../store/readmeStore'

interface PreviewPanelProps {
  previewMode: PreviewMode
  onPreviewModeChange: (mode: PreviewMode) => void
  markdown: string
  isLoading: boolean
}

export const PreviewPanel = ({
  previewMode,
  onPreviewModeChange,
  markdown,
  isLoading,
}: PreviewPanelProps) => (
  <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-panel/70 p-4 shadow-panel">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-muted">Preview</p>
        <p className="text-sm text-muted">Atualiza em tempo real</p>
      </div>
      <div className="flex gap-2">
        <Button
          variant={previewMode === 'visual' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => onPreviewModeChange('visual')}
        >
          Preview visual
        </Button>
        <Button
          variant={previewMode === 'markdown' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => onPreviewModeChange('markdown')}
        >
          Markdown puro
        </Button>
      </div>
    </div>
    <MarkdownPreview markdown={markdown} mode={previewMode} isLoading={isLoading} />
  </section>
)
