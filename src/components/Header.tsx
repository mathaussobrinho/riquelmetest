import { NavLink } from 'react-router-dom'
import { profile } from '../content/profile'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  'cabecalho__menu__link' + (isActive ? ' cabecalho__menu__link--active' : '')

export function Header() {
  return (
    <header className="cabecalho">
      <div className="cabecalho__inner">
        <div className="cabecalho__brand" aria-hidden="true">
          <span className="cabecalho__brand-dot" />
          <span>{profile.brand}</span>
        </div>
        <nav className="cabecalho__menu" aria-label="Principal">
          <NavLink className={linkClass} to="/" end>
            Home
          </NavLink>
          <NavLink className={linkClass} to="/sobre">
            Sobre
          </NavLink>
          <NavLink className={linkClass} to="/certificados">
            Certificados
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
