import { useMemo } from 'react'
import { marked } from 'marked'
import type { PreviewMode } from '../../store/readmeStore'

marked.setOptions({ breaks: true })

interface MarkdownPreviewProps {
  markdown: string
  mode: PreviewMode
  isLoading: boolean
}

export const MarkdownPreview = ({ markdown, mode, isLoading }: MarkdownPreviewProps) => {
  const html = useMemo(
    () => marked.parse(markdown, { breaks: true }) as string,
    [markdown],
  )

  if (isLoading) {
    return (
      <div className="space-y-3 rounded-2xl border border-white/10 bg-panel/70 p-6">
        {[...Array(6)].map((_, index) => (
          <div
            key={index}
            className="h-4 w-full rounded-full bg-gradient-to-r from-white/10 via-white/20 to-white/10 bg-[length:200%_100%] animate-shimmer"
          />
        ))}
      </div>
    )
  }

  if (mode === 'markdown') {
    return (
      <pre className="max-h-[70vh] overflow-auto rounded-2xl border border-white/10 bg-panel/70 p-6 text-xs text-ink">
        {markdown}
      </pre>
    )
  }

  return (
    <div
      className="markdown-preview max-h-[70vh] overflow-auto rounded-2xl border border-white/10 bg-panel/70 p-6 text-sm text-ink"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
