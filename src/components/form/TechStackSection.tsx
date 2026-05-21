import { useState } from 'react'
import { useWatch, type UseFormReturn } from 'react-hook-form'
import { Badge } from '../ui/Badge'
import { Input } from '../ui/Input'
import { FormSection } from './FormSection'
import type { ReadmeFormValues } from '../../types/readme.types'

const suggestions = [
  'React',
  'Node.js',
  'TypeScript',
  'Python',
  'Docker',
  'PostgreSQL',
  'Tailwind CSS',
  'Vite',
  'Zustand',
]

interface TechStackSectionProps {
  form: UseFormReturn<ReadmeFormValues>
}

export const TechStackSection = ({ form }: TechStackSectionProps) => {
  const { control, setValue } = form
  const techStack = useWatch({ control, name: 'techStack' }) ?? []
  const [input, setInput] = useState('')

  const addTech = (value: string) => {
    const tech = value.trim()
    if (!tech || techStack.includes(tech)) {
      return
    }
    setValue('techStack', [...techStack, tech], { shouldDirty: true })
  }

  const removeTech = (tech: string) => {
    setValue(
      'techStack',
      techStack.filter((item) => item !== tech),
      { shouldDirty: true },
    )
  }

  return (
    <FormSection title="Stack de tecnologias" description="Tags dinamicas e sugestoes">
      <Input
        label="Adicionar tecnologia"
        placeholder="Digite e pressione Enter"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault()
            addTech(input)
            setInput('')
          }
        }}
      />
      <div className="flex flex-wrap gap-2">
        {techStack.map((tech) => (
          <Badge key={tech} selected onClick={() => removeTech(tech)}>
            {tech}
          </Badge>
        ))}
      </div>
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">Sugestoes</p>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((tech) => (
            <Badge key={tech} onClick={() => addTech(tech)}>
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </FormSection>
  )
}
