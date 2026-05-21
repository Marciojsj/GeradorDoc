import { useMemo } from 'react'
import { Button } from '../components/ui/Button'
import { Sidebar } from '../components/layout/Sidebar'
import { MobileTabs } from '../components/layout/MobileTabs'
import { PreviewPanel } from '../components/layout/PreviewPanel'
import { ReadmeFormSections } from '../components/form/ReadmeFormSections'
import { useReadmeForm } from '../hooks/useReadmeForm'
import { useExport } from '../hooks/useExport'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { templates } from '../utils/templates'
import { buildReadme } from '../utils/markdownGenerator'
import { useReadmeStore } from '../store/readmeStore'

export const Home = () => {
  const form = useReadmeForm()
  const { applyTemplate, applyExample, resetForm } = form
  const { exportMarkdown, copyMarkdown, clearAll } = useExport({
    getValues: form.getValues,
    onReset: resetForm,
  })

  const { formData, previewMode, setPreviewMode, activeTab, setActiveTab } =
    useReadmeStore((state) => ({
      formData: state.formData,
      previewMode: state.previewMode,
      setPreviewMode: state.setPreviewMode,
      activeTab: state.activeTab,
      setActiveTab: state.setActiveTab,
    }))

  const markdown = useMemo(() => buildReadme(formData), [formData])
  const { debouncedValue, isDebouncing } = useDebouncedValue(markdown, 300)

  const actions = (
    <>
      <Button variant="secondary" onClick={applyExample}>
        Exemplo
      </Button>
      <Button onClick={exportMarkdown}>Exportar README.md</Button>
      <Button variant="secondary" onClick={copyMarkdown}>
        Copiar Markdown
      </Button>
      <Button variant="danger" onClick={clearAll}>
        Limpar tudo
      </Button>
    </>
  )

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <MobileTabs activeTab={activeTab} onChange={setActiveTab} />

      <div className={`${activeTab === 'form' ? 'block' : 'hidden'} lg:block`}>
        <Sidebar templates={templates} onTemplateSelect={applyTemplate} actions={actions}>
          <form className="flex flex-col gap-4" onSubmit={(event) => event.preventDefault()}>
            <ReadmeFormSections form={form} />
          </form>
        </Sidebar>
      </div>

      <div className={`${activeTab === 'preview' ? 'block' : 'hidden'} lg:block`}>
        <PreviewPanel
          previewMode={previewMode}
          onPreviewModeChange={setPreviewMode}
          markdown={debouncedValue}
          isLoading={isDebouncing}
        />
      </div>
    </div>
  )
}
