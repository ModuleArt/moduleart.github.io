import { Download } from './Download'
import { LegalDocument } from './LegalDocument'
import { LinkGroup } from './LinkGroup'
import { ProjectFeature } from './ProjectFeature'

export interface Project {
  title: string
  shortDescription: string
  href: string
  appIcon: string
  favicon?: { light: string; dark: string }
  images: string[]
  githubPath: string
  donateUrl?: string
  downloads: Download[]
  features?: ProjectFeature[]
  documents?: LegalDocument[]
  footerLinks?: LinkGroup[]
}
