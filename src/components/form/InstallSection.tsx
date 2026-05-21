import { type UseFormReturn } from 'react-hook-form'
import { Textarea } from '../ui/Textarea'
import { FormSection } from './FormSection'
import type { ReadmeFormValues } from '../../types/readme.types'

interface InstallSectionProps {
  form: UseFormReturn<ReadmeFormValues>
}

export const InstallSection = ({ form }: InstallSectionProps) => {
  const { register } = form

  return (
    <FormSection title="Instalacao" description="Requisitos e passos de setup">
      <Textarea
        label="Pre-requisitos"
        placeholder="Node.js 18+, Git, Docker"
        {...register('prerequisites')}
      />
      <Textarea
        label="Passo a passo"
        placeholder="npm install\nnpm run dev"
        {...register('installSteps')}
      />
    </FormSection>
  )
}
