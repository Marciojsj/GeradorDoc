import { type UseFormReturn } from 'react-hook-form'
import { Select } from '../ui/Select'
import { FormSection } from './FormSection'
import type { ReadmeFormValues } from '../../types/readme.types'

interface LicenseSectionProps {
  form: UseFormReturn<ReadmeFormValues>
}

export const LicenseSection = ({ form }: LicenseSectionProps) => {
  const { register } = form

  return (
    <FormSection title="Licenca" description="Escolha a licenca do projeto">
      <Select label="Licenca" {...register('license')}>
        <option value="MIT">MIT</option>
        <option value="Apache-2.0">Apache 2.0</option>
        <option value="GPL-3.0">GPL-3.0</option>
        <option value="BSD-3-Clause">BSD</option>
        <option value="None">Sem licenca</option>
      </Select>
    </FormSection>
  )
}
