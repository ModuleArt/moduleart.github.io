import { LegalDocument } from '@/interfaces/LegalDocument'
import { Project } from '@/interfaces/Project'

export const routeDictionary = {
  home: () => '/',
  about: () => '/about',
  project: (project: Project) => project.href,
  document: (project: Project, document: LegalDocument) => `${project.href}${document.href}`,
}
