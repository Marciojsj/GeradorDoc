import { saveAs } from 'file-saver'
import { toast } from 'react-hot-toast'
import type { UseFormGetValues } from 'react-hook-form'
import type { ReadmeFormValues } from '../types/readme.types'
import { buildReadme } from '../utils/markdownGenerator'

interface ExportOptions {
  getValues: UseFormGetValues<ReadmeFormValues>
  onReset: () => void
}

const toFileName = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'readme'

export const useExport = ({ getValues, onReset }: ExportOptions) => {
  const getMarkdown = () => buildReadme(getValues())

  const exportMarkdown = () => {
    const markdown = getMarkdown()
    const fileName = toFileName(getValues().projectName || 'readme')
    const file = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    saveAs(file, `${fileName}.md`)
    toast.success('README.md exported')
  }

  const copyMarkdown = async () => {
    const markdown = getMarkdown()
    try {
      await navigator.clipboard.writeText(markdown)
      toast.success('Markdown copied to clipboard')
    } catch (error) {
      console.error(error)
      toast.error('Failed to copy Markdown')
    }
  }

  const clearAll = () => {
    const confirmed = window.confirm('Clear all fields?')
    if (!confirmed) {
      return
    }
    onReset()
    toast.success('All fields cleared')
  }

  return {
    exportMarkdown,
    copyMarkdown,
    clearAll,
  }
}
