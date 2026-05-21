import { useWatch, type UseFormReturn } from 'react-hook-form'
import { Badge } from '../ui/Badge'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'
import { FormSection } from './FormSection'
import type { BadgeOption, ReadmeFormValues } from '../../types/readme.types'

const badgeOptions: Array<{ id: BadgeOption; label: string }> = [
  { id: 'mit', label: 'MIT License' },
  { id: 'node', label: 'Node version' },
  { id: 'npm', label: 'npm version' },
  { id: 'build', label: 'Build passing' },
  { id: 'coverage', label: 'Coverage' },
]

interface ProjectInfoSectionProps {
  form: UseFormReturn<ReadmeFormValues>
}

export const ProjectInfoSection = ({ form }: ProjectInfoSectionProps) => {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = form

  const selectedBadges = useWatch({ control, name: 'badges' }) ?? []

  const toggleBadge = (badge: BadgeOption) => {
    const next = selectedBadges.includes(badge)
      ? selectedBadges.filter((item) => item !== badge)
      : [...selectedBadges, badge]

    setValue('badges', next, { shouldDirty: true })
  }

  return (
    <FormSection
      title="Informacoes do projeto"
      description="Identidade, links e badges principais"
      defaultOpen
    >
      <Input
        label="Nome do projeto"
        placeholder="README Generator"
        error={errors.projectName?.message as string | undefined}
        {...register('projectName')}
      />
      <Input
        label="Descricao curta"
        placeholder="Gerador de README profissional em minutos"
        error={errors.shortDescription?.message as string | undefined}
        {...register('shortDescription')}
      />
      <Textarea
        label="Descricao longa"
        placeholder="Descreva o objetivo do projeto, publico e contexto."
        {...register('longDescription')}
      />
      <Input
        label="URL do repositorio"
        placeholder="https://github.com/seu-usuario/readme-generator"
        {...register('repoUrl')}
      />
      <Input
        label="URL do demo"
        placeholder="https://readme-generator.app"
        {...register('demoUrl')}
      />
      <div className="space-y-2">
        <p className="text-sm font-medium text-ink">Badges</p>
        <div className="flex flex-wrap gap-2">
          {badgeOptions.map((badge) => (
            <Badge
              key={badge.id}
              selected={selectedBadges.includes(badge.id)}
              onClick={() => toggleBadge(badge.id)}
            >
              {badge.label}
            </Badge>
          ))}
        </div>
      </div>
    </FormSection>
  )
}
