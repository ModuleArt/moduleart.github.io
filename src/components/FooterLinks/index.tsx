import { FC } from 'react'
import { Props } from './Props'
import './index.scss'
import { Link } from '@/components/Link'

export const FooterLinks: FC<Props> = ({ groups }) => {
  return (
    <div className="footer-links">
      {groups.map((group) => (
        <div key={`footer-group--${group.groupName}`} className="footer-links__group">
          {group.groupName && <span>{group.groupName}</span>}
          <ul className="footer-links__list">
            {group.links.map((link) => (
              <li key={`footer-link--${link.href}`}>
                <Link text={link.text} href={link.href} internal={link.internal} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
