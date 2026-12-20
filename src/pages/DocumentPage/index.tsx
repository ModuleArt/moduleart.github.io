import { FC, Fragment } from 'react'
import { PageMeta } from '@/components/PageMeta'
import { Props } from './Props'
import './index.scss'
import { Link } from '@/components/Link'
import { WidthLimiter } from '@/components/WidthLimiter'

export const DocumentPage: FC<Props> = ({ project, document }) => {
  return (
    <div className="document-page">
      <PageMeta title={`${document.name} - ${project.title}`} />

      <h1 className="document-page__title">{document.name}</h1>

      <WidthLimiter maxWidth={480} className="document-page__metadata">
        <p>Last Updated: {document.lastUpdated}</p>
        <p>Developer: {document.developer}</p>
        <p>
          Contact: <Link text="module.art.team@gmail.com" href="mailto:module.art.team@gmail.com" />
        </p>

        {document.body.map(({ title, header, list, footer }, index) => (
          <div key={`block--${index}`} className="document-page__block">
            {title && <h2 className="document-page__subtitle">{title}</h2>}
            {header?.map((item, index) => (
              <Fragment key={`header--${index}`}>
                {item.title && <h3 className="document-page__paragraph-title">{item.title}</h3>}
                <p className="document-page__paragraph-body">{item.body}</p>
              </Fragment>
            ))}
            {list && (
              <ul className="document-page__list">
                {list.map((item, index) => (
                  <li className="document-page__list-item" key={`list-item--${index}`}>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {footer?.map((item, index) => (
              <Fragment key={`footer--${index}`}>
                {item.title && <h3 className="document-page__paragraph-title">{item.title}</h3>}
                <p className="document-page__paragraph-body">{item.body}</p>
              </Fragment>
            ))}
          </div>
        ))}
      </WidthLimiter>
    </div>
  )
}
