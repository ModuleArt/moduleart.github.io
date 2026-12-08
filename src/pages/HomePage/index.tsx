import { FC } from 'react'
import { ProjectsList } from '@/components/ProjectsList'
import { mainConfig } from '@/config/Main'
import { PageMeta } from '@/components/PageMeta'

export const HomePage: FC = () => {
  const projects = [...mainConfig.csProjects, ...mainConfig.osProjects].map((project) => ({
    title: project.title,
    description: project.shortDescription,
    icon: project.appIcon,
    href: project.href,
    platforms: project.downloads.map((download) => download.platform),
  }))

  return (
    <div className="home-page">
      <PageMeta title={mainConfig.title} />

      <ProjectsList projects={projects} />
    </div>
  )
}
