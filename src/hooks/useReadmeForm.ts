import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { readmeSchema } from '../utils/validators'
import { defaultValues, exampleValues, templates } from '../utils/templates'
import { useReadmeStore } from '../store/readmeStore'
import type { ReadmeFormValues } from '../types/readme.types'

export const useReadmeForm = () => {
  const setFormData = useReadmeStore((state) => state.setFormData)

  const form = useForm<ReadmeFormValues>({
    defaultValues,
    resolver: zodResolver(readmeSchema),
    mode: 'onChange',
  })

  const values = useWatch({ control: form.control }) as ReadmeFormValues

  useEffect(() => {
    if (values) {
      setFormData(values)
    }
  }, [values, setFormData])

  const applyTemplate = (templateId: string) => {
    const template = templates.find((item) => item.id === templateId)
    if (template) {
      form.reset(template.values)
    }
  }

  const resetForm = () => {
    form.reset(defaultValues)
  }

  const applyExample = () => {
    form.reset(exampleValues)
  }

  return {
    ...form,
    applyTemplate,
    applyExample,
    resetForm,
  }
}
