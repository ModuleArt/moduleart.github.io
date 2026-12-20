import { FC } from 'react'
import { useLocation } from 'react-router-dom'
import { Link as RouterLink } from 'react-router-dom'
import { Link } from '@/components/Link'
import './index.scss'

export const Header: FC = () => {
  const location = useLocation()

  return (
    <header className="header">
      {location.pathname === '/' ? (
        <div className="header__logo">
          <img width={256} className="header__logo-image" src="/assets/images/moduleart.webp" alt="ModuleArt" />
        </div>
      ) : (
        <RouterLink to="/" className="header__logo header__logo--clickable">
          <img width={256} className="header__logo-image" src="/assets/images/moduleart.webp" alt="ModuleArt" />
        </RouterLink>
      )}
      <ul className="header__links">
        <li>
          <Link text="GitHub" href="https://github.com/ModuleArt" />
        </li>
        <li>
          <Link text="Discord" href="https://discord.gg/rJ7u2uPbY6" />
        </li>
        <li>
          <Link text="About" href="/about" internal />
        </li>
      </ul>
    </header>
  )
}
