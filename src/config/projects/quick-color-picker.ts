import { Project } from '@/interfaces/Project'
import { Platform } from '@/enums/Platform'
import { FileExtension } from '@/enums/FileExtension'

export const Project_QuickColorPicker: Project = {
  title: 'Quick Color Picker',
  shortDescription: 'Lightweight desktop color picker and color editor utility for Windows.',
  href: '/quickcolorpicker',
  appIcon: '/assets/images/projects/quick-color-picker/icon.webp',
  images: ['/assets/images/projects/quick-color-picker/1.webp', '/assets/images/projects/quick-color-picker/2.webp'],
  githubPath: 'ModuleArt/quick-color-picker',
  donateUrl: 'https://opencollective.com/moduleart',
  downloads: [{ platform: Platform.win, fileExtension: FileExtension.msi, requirements: 'Windows 7+' }],
  footerLinks: [
    {
      groupName: 'Developed by Eugene Volynko',
      links: [
        { text: 'GitHub', href: 'https://github.com/Beelink' },
        { text: 'LinkedIn', href: 'https://www.linkedin.com/in/eugene-volynko' },
      ],
    },
  ],
}
