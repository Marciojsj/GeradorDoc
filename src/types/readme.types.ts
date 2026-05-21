export type BadgeOption = 'mit' | 'node' | 'npm' | 'build' | 'coverage'

export type LicenseOption =
  | 'MIT'
  | 'Apache-2.0'
  | 'GPL-3.0'
  | 'BSD-3-Clause'
  | 'None'

export interface ReadmeFormValues {
  projectName: string
  shortDescription: string
  longDescription: string
  repoUrl: string
  demoUrl: string
  badges: BadgeOption[]
  techStack: string[]
  features: string[]
  prerequisites: string
  installSteps: string
  usageExamples: string
  usageCode: string
  usageLanguage: string
  includeContributing: boolean
  contributingText: string
  authorName: string
  authorGithub: string
  authorLinkedIn: string
  authorEmail: string
  license: LicenseOption
}

export interface ReadmeTemplate {
  id: string
  label: string
  values: ReadmeFormValues
}
