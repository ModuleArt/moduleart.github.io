import { Project } from '@/interfaces/Project'
import { Platform } from '@/enums/Platform'
import { FileExtension } from '@/enums/FileExtension'

export const Project_PlainBudget: Project = {
  title: 'PlainBudget',
  shortDescription: 'Track your expenses and income. A simple app that helps you keep an eye on your finances.',
  href: '/plainbudget',
  appIcon: '/assets/images/projects/plain-budget/icon.webp',
  images: ['/assets/images/projects/plain-budget/main.webp'],
  githubPath: 'ModuleArt/plain-color',
  donateUrl: 'https://opencollective.com/moduleart/projects/plainbudget',
  downloads: [
    { platform: Platform.ios, fileExtension: FileExtension.dmg, requirements: 'iOS 16.4+' },
    { platform: Platform.mac, fileExtension: FileExtension.dmg, requirements: 'macOS 11+' },
  ],
  authorName: 'Eugene Volynko',
  authorUrl: 'https://github.com/Beelink',
}
