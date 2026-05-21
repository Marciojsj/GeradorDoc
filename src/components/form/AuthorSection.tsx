import { type UseFormReturn } from 'react-hook-form'
import { Input } from '../ui/Input'
import { FormSection } from './FormSection'
import type { ReadmeFormValues } from '../../types/readme.types'

interface AuthorSectionProps {
  form: UseFormReturn<ReadmeFormValues>
}

export const AuthorSection = ({ form }: AuthorSectionProps) => {
  const { register } = form

  return (
    <FormSection title="Autor" description="Dados de contato e redes">
      <Input label="Nome" placeholder="Seu nome" {...register('authorName')} />
      <Input label="GitHub URL" placeholder="https://github.com/seu-usuario" {...register('authorGithub')} />
      <Input
        label="LinkedIn URL"
        placeholder="https://linkedin.com/in/seu-perfil"
        {...register('authorLinkedIn')}
      />
      <Input label="Email" placeholder="voce@email.com" {...register('authorEmail')} />
    </FormSection>
  )
}
