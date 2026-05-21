import type { BadgeOption, ReadmeFormValues } from '../types/readme.types'

const badgeMap: Record<BadgeOption, string> = {
  mit: 'https://img.shields.io/badge/license-MIT-green',
  node: 'https://img.shields.io/badge/node-18%2B-brightgreen',
  npm: 'https://img.shields.io/badge/npm-latest-red',
  build: 'https://img.shields.io/badge/build-passing-success',
  coverage: 'https://img.shields.io/badge/coverage-90%25-brightgreen',
}

const badgeLabels: Record<BadgeOption, string> = {
  mit: 'MIT License',
  node: 'Node Version',
  npm: 'npm Version',
  build: 'Build Passing',
  coverage: 'Coverage',
}



const ensureList = (items: string[]): string => items.map((item) => `- ${item}`).join('\n')

/**
 * Monta o README.md com base nos dados preenchidos no formulario.
 */
export const buildReadme = (values: ReadmeFormValues): string => {
  const lines: string[] = []

  lines.push(`# ${values.projectName || 'Project Title'}`)

  if (values.badges.length) {
    const badgeLine = values.badges
      .map((badge) => `![${badgeLabels[badge]}](${badgeMap[badge]})`)
      .join(' ')
    lines.push(badgeLine)
  }

  lines.push(`> ${values.shortDescription || 'Short project description.'}`)

  if (values.longDescription.trim()) {
    lines.push(values.longDescription.trim())
  }

  if (values.repoUrl || values.demoUrl) {
    const links: string[] = []
    if (values.repoUrl) {
      links.push(`- Repository: ${values.repoUrl}`)
    }
    if (values.demoUrl) {
      links.push(`- Demo: ${values.demoUrl}`)
    }
    lines.push('## Links')
    lines.push(links.join('\n'))
  }

  if (values.techStack.length) {
    lines.push('## Tech Stack')
    lines.push(ensureList(values.techStack))
  }

  if (values.features.length) {
    lines.push('## Features')
    lines.push(ensureList(values.features))
  }

  if (values.prerequisites.trim() || values.installSteps.trim()) {
    lines.push('## Installation')

    if (values.prerequisites.trim()) {
      lines.push('### Prerequisites')
      lines.push(values.prerequisites.trim())
    }

    if (values.installSteps.trim()) {
      lines.push('### Steps')
      lines.push(values.installSteps.trim())
    }
  }

  if (values.usageExamples.trim() || values.usageCode.trim()) {
    lines.push('## Usage')

    if (values.usageExamples.trim()) {
      lines.push(values.usageExamples.trim())
    }

    if (values.usageCode.trim()) {
      lines.push('```' + values.usageLanguage)
      lines.push(values.usageCode.trim())
      lines.push('```')
    }
  }

  if (values.includeContributing && values.contributingText.trim()) {
    lines.push('## Contributing')
    lines.push(values.contributingText.trim())
  }

  if (values.authorName || values.authorGithub || values.authorLinkedIn || values.authorEmail) {
    lines.push('## Author')
    if (values.authorName) {
      lines.push(`- Name: ${values.authorName}`)
    }
    if (values.authorGithub) {
      lines.push(`- GitHub: ${values.authorGithub}`)
    }
    if (values.authorLinkedIn) {
      lines.push(`- LinkedIn: ${values.authorLinkedIn}`)
    }
    if (values.authorEmail) {
      lines.push(`- Email: ${values.authorEmail}`)
    }
  }

  lines.push('## License')
  lines.push(values.license === 'None' ? 'No license specified.' : values.license)

  return `${lines.join('\n\n')}\n`
}
