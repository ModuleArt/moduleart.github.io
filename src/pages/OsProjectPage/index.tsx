import { FC, useEffect, useState } from 'react'
import { formatBytes } from '@/utils/bytes'
import { Props } from './Props'
import { Slider } from '@/components/Slider'
import { Loading } from '@/components/Loading'
import { Link } from '@/components/Link'
import { MarkdownView } from '@/components/MarkdownView'
import { Contributors } from '@/components/Contributors'
import './index.scss'
import { PageMeta } from '@/components/PageMeta'
import apiClient from '@/api'
import { DownloadAsset } from '@/interfaces/DownloadAsset'
import cn from 'classnames'
import { mainConfig } from '@/config/Main'
import { ProjectsList } from '@/components/ProjectsList'
import { getPlatformIcon } from '@/utils/platform'
import { FooterLinks } from '@/components/FooterLinks'
import { cacheify } from '@/utils/cacheify'

export const OsProjectPage: FC<Props> = ({ project }) => {
  const [isLatestReleaseLoading, setIsLatestReleaseLoading] = useState(true)
  const [latestRelease, setLatestRelease] = useState<{
    version: string
    releaseMd: string
    releaseDate: string
    tagName: string
    assets: DownloadAsset[]
  }>({
    version: '',
    releaseMd: '',
    releaseDate: '',
    tagName: '',
    assets: [],
  })

  const [isProjectDataLoading, setIsProjectDataLoading] = useState(true)
  const [projectData, setProjectData] = useState<{ stars: string; openedIssues: string }>({
    stars: '',
    openedIssues: '',
  })

  const [isContributorsLoading, setIsContributorsLoading] = useState(true)
  const [contributors, setContributors] = useState<
    {
      login: string
      profileUrl: string
      avatarUrl: string
    }[]
  >([])

  useEffect(() => {
    cacheify(
      `GITHUB_LATEST_RELEASE:${project.href}`,
      async () => {
        const { data } = await apiClient.get<{
          tag_name: string
          assets: { size: number; browser_download_url: string }[]
          body: string
          published_at: string
        }>(`/repos/${project.githubPath}/releases/latest`)
        return data
      },
      {
        ttlMs: 60 * 60 * 1000, // 1 hour
      },
    ).then((data) => {
      const releaseData = {
        version: data.tag_name,
        releaseMd: data.body,
        releaseDate: new Date(data.published_at).toLocaleDateString('en-US', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        }),
        tagName: data.tag_name,
        assets: data.assets
          .map((asset) => {
            const assetNameSplitted = asset.browser_download_url.split('.')
            const assetExt = assetNameSplitted.length ? assetNameSplitted.pop() : undefined

            if (assetExt) {
              const download = project.downloads.find((download) => download.fileExtension === assetExt)

              if (download) {
                return { size: formatBytes(asset.size), downloadUrl: asset.browser_download_url, download }
              }
            }

            return null
          })
          .filter((a) => a !== null),
      }

      if (releaseData.version[0] !== 'v') {
        releaseData.version = `v${releaseData.version}`
      }

      setLatestRelease(releaseData)
      setIsLatestReleaseLoading(false)
    })

    cacheify(
      `GITHUB_REPO_DATA:${project.href}`,
      async () => {
        const { data } = await apiClient.get<{ stargazers_count: string; open_issues_count: string }>(`/repos/${project.githubPath}`)
        return data
      },
      {
        ttlMs: 24 * 60 * 60 * 1000, // 1 day
      },
    ).then((data) => {
      setProjectData({
        stars: data.stargazers_count,
        openedIssues: data.open_issues_count,
      })
      setIsProjectDataLoading(false)
    })

    cacheify(
      `GITHUB_CONTRIBUTORS:${project.href}`,
      async () => {
        const { data } = await apiClient.get<{ login: string; html_url: string; avatar_url: string }[]>(`/repos/${project.githubPath}/contributors`)
        return data
      },
      {
        ttlMs: 24 * 60 * 60 * 1000, // 1 day
      },
    ).then((data) => {
      setContributors(
        data.map((c) => {
          return {
            isLoading: false,
            login: c.login,
            profileUrl: c.html_url,
            avatarUrl: c.avatar_url,
          }
        }),
      )
      setIsContributorsLoading(false)
    })
  }, [project])

  return (
    <div className="os-project-page">
      <PageMeta title={`${project.title} - ${project.shortDescription}`} favicon={project.favicon} image={project.appIcon} />

      <div className="os-project-page__head">
        <img width={96} height={96} className="os-project-page__app-icon" src={project.appIcon} alt={`${project.title} icon`} />
        <h1 className="os-project-page__title">{project.title}</h1>
        <h2 className="os-project-page__description">{project.shortDescription}</h2>
        {isLatestReleaseLoading || isProjectDataLoading ? (
          <Loading />
        ) : (
          <div className="os-project-page__buttons">
            {latestRelease.assets.map((asset) => (
              <div className="os-project-page__button-holder" key={asset.download.fileExtension}>
                <a className="os-project-page__button os-project-page__button--primary" href={asset.downloadUrl}>
                  <img width={24} height={24} src={getPlatformIcon(asset.download.platform)} alt="Download" />
                  <span className="os-project-page__button-text">Download</span>
                  <span className="os-project-page__button-version">{latestRelease.version}</span>
                </a>
                <span className="os-project-page__button-label">
                  {asset.download.requirements}, {asset.download.fileExtension}, {asset.size}
                </span>
              </div>
            ))}
            <div className="os-project-page__button-holder">
              <a className="os-project-page__button" href={`https://github.com/${project.githubPath}`} target="_blank">
                <img width={24} height={24} src="/assets/images/icons/google-material-icons/ic:baseline-code.svg" alt="" />
                <span className="os-project-page__button-text">GitHub</span>
              </a>
              <span className="os-project-page__button-label">
                ☆ {projectData.stars} stars, {projectData.openedIssues} issues
              </span>
            </div>
            {project.donateUrl && (
              <div className="os-project-page__button-holder">
                <a className="os-project-page__button" href={project.donateUrl} target="_blank">
                  <img width={24} height={24} src="/assets/images/icons/google-material-icons/ic:baseline-attach-money.svg" alt="" />
                  <span className="os-project-page__button-text">Donate</span>
                </a>
                <span className="os-project-page__button-label">Open Collective</span>
              </div>
            )}
          </div>
        )}
      </div>

      <Slider images={project.images} labels={project.images.map((_, i) => `${project.title} screenshot ${i + 1}`)} />

      {project.features && project.features.length > 0 && (
        <>
          <h2 className="os-project-page__tile-heading">Features</h2>
          <div className="os-project-page__features">
            {project.features.map((feature) => (
              <div className={cn('os-project-page__feature', { 'os-project-page__feature--small': !feature.description })} key={feature.icon}>
                <h3 className="os-project-page__feature-title">
                  <img width={24} height={24} className="os-project-page__feature-icon" src={feature.icon} alt="" />
                  {feature.title}
                </h3>
                {feature.description && <p className="os-project-page__feature-description">{feature.description}</p>}
                {feature.image && <img className="os-project-page__feature-image" src={feature.image} alt={feature.title} />}
              </div>
            ))}
          </div>
        </>
      )}

      <h2 className="os-project-page__tile-heading">What's new</h2>

      {!isLatestReleaseLoading && (
        <h3 className="os-project-page__release-name">
          <Link href={`https://github.com/${project.githubPath}/releases/latest`} text={`Release ${latestRelease.version}`} />
          <span className="os-project-page__release-date">{` - ${latestRelease.releaseDate}`}</span>
        </h3>
      )}

      {(isLatestReleaseLoading || latestRelease.releaseMd) && (
        <div className="os-project-page__tile">{isLatestReleaseLoading ? <Loading /> : <MarkdownView markdown={latestRelease.releaseMd} />}</div>
      )}

      <h2 className="os-project-page__tile-heading">Contributors</h2>

      <div className="os-project-page__tile">{isContributorsLoading ? <Loading /> : <Contributors contributors={contributors} />}</div>

      {project.footerLinks && <FooterLinks groups={project.footerLinks} />}

      <h2 className="os-project-page__tile-heading">Check out our other awesome apps!</h2>

      <ProjectsList
        projects={mainConfig.osProjects
          .filter((p) => p.href !== project.href)
          .map((project) => ({
            title: project.title,
            description: project.shortDescription,
            icon: project.appIcon,
            href: project.href,
            platforms: project.downloads.map((download) => download.platform),
          }))}
      />
    </div>
  )
}
