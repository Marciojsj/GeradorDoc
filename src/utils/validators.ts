import { z } from 'zod'

const optionalUrl = z.string().url().or(z.literal(''))
const optionalEmail = z.string().email().or(z.literal(''))

export const readmeSchema = z.object({
  projectName: z.string().min(1, 'Project name is required'),
  shortDescription: z.string().min(1, 'Short description is required'),
  longDescription: z.string().default(''),
  repoUrl: optionalUrl.default(''),
  demoUrl: optionalUrl.default(''),
  badges: z.array(z.enum(['mit', 'node', 'npm', 'build', 'coverage'])).default([]),
  techStack: z.array(z.string().min(1)).default([]),
  features: z.array(z.string().min(1)).default([]),
  prerequisites: z.string().default(''),
  installSteps: z.string().default(''),
  usageExamples: z.string().default(''),
  usageCode: z.string().default(''),
  usageLanguage: z.string().default('bash'),
  includeContributing: z.boolean().default(true),
  contributingText: z.string().default(''),
  authorName: z.string().default(''),
  authorGithub: optionalUrl.default(''),
  authorLinkedIn: optionalUrl.default(''),
  authorEmail: optionalEmail.default(''),
  license: z.enum(['MIT', 'Apache-2.0', 'GPL-3.0', 'BSD-3-Clause', 'None']),
})

export type ReadmeSchema = z.infer<typeof readmeSchema>
