import { useWatch, type UseFormReturn } from 'react-hook-form'
import { Textarea } from '../ui/Textarea'
import { FormSection } from './FormSection'
import type { ReadmeFormValues } from '../../types/readme.types'

interface ContributingSectionProps {
  form: UseFormReturn<ReadmeFormValues>
}

export const ContributingSection = ({ form }: ContributingSectionProps) => {
  const { register, control } = form
  const includeContributing = useWatch({ control, name: 'includeContributing' }) ?? true

  return (
    <FormSection title="Contribuindo" description="Inclua instrucoes para contribuidores">
      <label className="flex items-center gap-2 text-sm text-muted">
        <input
          type="checkbox"
          className="h-4 w-4 accent-primary"
          {...register('includeContributing')}
        />
        <span className="text-ink">Incluir secao de contribuicao</span>
      </label>
      <Textarea
        label="Texto de contribuicao"
        placeholder="Explique como contribuir com o projeto."
        disabled={!includeContributing}
        className={includeContributing ? '' : 'opacity-60'}
        {...register('contributingText')}
      />
    </FormSection>
  )
}
