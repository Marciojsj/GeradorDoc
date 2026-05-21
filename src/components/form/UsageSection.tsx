import { type UseFormReturn } from 'react-hook-form'
import { Select } from '../ui/Select'
import { Textarea } from '../ui/Textarea'
import { FormSection } from './FormSection'
import type { ReadmeFormValues } from '../../types/readme.types'

interface UsageSectionProps {
  form: UseFormReturn<ReadmeFormValues>
}

export const UsageSection = ({ form }: UsageSectionProps) => {
  const { register } = form

  return (
    <FormSection title="Como usar" description="Exemplos e bloco de codigo">
      <Textarea
        label="Exemplos de uso"
        placeholder="Explique o fluxo principal de uso."
        {...register('usageExamples')}
      />
      <Select label="Linguagem do codigo" {...register('usageLanguage')}>
        <option value="bash">bash</option>
        <option value="ts">TypeScript</option>
        <option value="js">JavaScript</option>
        <option value="json">JSON</option>
        <option value="yaml">YAML</option>
        <option value="python">Python</option>
      </Select>
      <Textarea
        label="Bloco de codigo"
        placeholder="npm run dev"
        {...register('usageCode')}
      />
    </FormSection>
  )
}
