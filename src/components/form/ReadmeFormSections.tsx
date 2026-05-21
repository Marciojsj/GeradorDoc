import type { UseFormReturn } from 'react-hook-form'
import { AuthorSection } from './AuthorSection'
import { ContributingSection } from './ContributingSection'
import { FeaturesSection } from './FeaturesSection'
import { InstallSection } from './InstallSection'
import { LicenseSection } from './LicenseSection'
import { ProjectInfoSection } from './ProjectInfoSection'
import { TechStackSection } from './TechStackSection'
import { UsageSection } from './UsageSection'
import type { ReadmeFormValues } from '../../types/readme.types'

interface ReadmeFormSectionsProps {
  form: UseFormReturn<ReadmeFormValues>
}

export const ReadmeFormSections = ({ form }: ReadmeFormSectionsProps) => (
  <>
    <ProjectInfoSection form={form} />
    <TechStackSection form={form} />
    <FeaturesSection form={form} />
    <InstallSection form={form} />
    <UsageSection form={form} />
    <ContributingSection form={form} />
    <AuthorSection form={form} />
    <LicenseSection form={form} />
  </>
)
