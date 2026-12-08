import { FC } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import cn from 'classnames'
import { Props } from './Props'
import './index.scss'

export const ProjectCard: FC<Props> = ({ className, title, description, href, icon, platforms = [] }) => {
  return (
    <div
      className={cn({
        'project-card': true,
        [className]: true,
      })}
    >
      <h2 className="project-card__title">
        <span className="project-card__title-text"> {title} </span>
        {platforms.length > 0 && <span className="project-card__title-platform">for {platforms.join(', ')}</span>}
      </h2>
      {description && <h3 className="project-card__description">{description}</h3>}
      <RouterLink className="project-card__tile" to={href}>
        <img className="project-card__bg" src={icon} alt="" />
        <img className="project-card__icon" src={icon} alt={title} />
      </RouterLink>
    </div>
  )
}
