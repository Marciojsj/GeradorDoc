import { useState } from 'react'
import { useWatch, type UseFormReturn } from 'react-hook-form'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { FormSection } from './FormSection'
import type { ReadmeFormValues } from '../../types/readme.types'

interface FeaturesSectionProps {
  form: UseFormReturn<ReadmeFormValues>
}

export const FeaturesSection = ({ form }: FeaturesSectionProps) => {
  const { control, setValue } = form
  const features = useWatch({ control, name: 'features' }) ?? []
  const [feature, setFeature] = useState('')

  const addFeature = () => {
    const value = feature.trim()
    if (!value) {
      return
    }
    setValue('features', [...features, value], { shouldDirty: true })
    setFeature('')
  }

  const removeFeature = (value: string) => {
    setValue(
      'features',
      features.filter((item) => item !== value),
      { shouldDirty: true },
    )
  }

  return (
    <FormSection title="Funcionalidades" description="Lista de features principais">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          label="Nova feature"
          placeholder="Digite uma funcionalidade"
          value={feature}
          onChange={(event) => setFeature(event.target.value)}
        />
        <div className="flex items-end">
          <Button variant="secondary" onClick={addFeature}>
            Adicionar
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {features.map((item) => (
          <Badge key={item} selected onClick={() => removeFeature(item)}>
            {item}
          </Badge>
        ))}
      </div>
    </FormSection>
  )
}
