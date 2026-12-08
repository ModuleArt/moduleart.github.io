import { Project } from '@/interfaces/Project'

export interface MainConfig {
  url: string
  title: string
  description: string
  osProjects: Project[]
  csProjects: Project[]
}
