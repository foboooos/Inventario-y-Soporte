import type { MouseEvent } from 'react'
import type { AuthUser } from '../types/auth'
import { routesForRole, type RouteKey } from '../routes'
import { RoleIcon } from './RoleIcon'

type SidebarProps = {
  user: AuthUser
  activeRoute: RouteKey | null
  onNavigate: (route: RouteKey) => void
  onLogout: () => void
  mobileOpen: boolean
  onToggleMobile: () => void
  headerAction?: { label: string; onClick: () => void }
}

function RouteIcon({ route }: { route: RouteKey }) {
  if (route === 'support') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4.12A2.5 2.5 0 0 1 4 12.5v-7Z" /><path d="M8 8h8M8 11h5" /></svg>
  }

  if (route === 'inventory') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4.5 7.5 7.5 4 7.5-4M12 21v-9.5M8 5.25l8 4.5" /></svg>
  }

  if (route === 'inbox') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5v-13Z" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>
  }

  if (route === 'subjects') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" /><path d="M12 3h5.5A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5H12" /><path d="M8 7h1.5M8 10.5h1.5M14.5 7H16M14.5 10.5H16" /></svg>
  }

  if (route === 'software') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5v-13Z" /><path d="M4 8h16M8 5.5h.01M11 5.5h.01" /></svg>
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a2 2 0 0 1 2 2v.38a6.8 6.8 0 0 1 1.55.9l.33-.19a2 2 0 1 1 2 3.46l-.33.19c.08.36.12.73.12 1.11s-.04.75-.12 1.11l.33.19a2 2 0 1 1-2 3.46l-.33-.19a6.8 6.8 0 0 1-1.55.9v.38a2 2 0 1 1-4 0v-.38a6.8 6.8 0 0 1-1.55-.9l.33.19a2 2 0 1 1-2-3.46l.33-.19A5.7 5.7 0 0 1 6.33 12c0-.38.04-.75.12-1.11l-.33-.19a2 2 0 1 1 2-3.46l.33.19A6.8 6.8 0 0 1 10 5.88V5.5a2 2 0 0 1 2-2Z" /><circle cx="12" cy="11.35" r="2.5" /></svg>
}

export function Sidebar({ user, activeRoute, onNavigate, onLogout, mobileOpen, onToggleMobile, headerAction }: SidebarProps) {
  const visibleRoutes = routesForRole(user.rol)
  const roleLabels: Record<string, string> = {
    ADMIN: 'Administrador',
    TECNICO: 'Técnico',
    DOCENTE: 'Docente',
  }
  const roleLabel = roleLabels[user.rol] ?? user.rol

  function handleLinkClick(event: MouseEvent<HTMLAnchorElement>, key: RouteKey) {
    if (event.defaultPrevented) return
    if (event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    onNavigate(key)
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-panel">
        <div className="sidebar-panel-inner">
          <div className="sidebar-brand">
            <img className="sidebar-brand-mark" src="/logo-colegio.svg" alt="" aria-hidden="true" />
            <span className="sidebar-brand-text">
              <strong className="sidebar-brand-name">Inventario y Soporte</strong>
              <span className="sidebar-brand-scope">Gestión escolar</span>
            </span>
          </div>

          <nav className="sidebar-nav" id="main-navigation" aria-label="Navegación principal">
            {visibleRoutes.map((route) => (
              <a
                className={`sidebar-link${activeRoute === route.key ? ' active' : ''}${route.mobileOnly ? ' sidebar-link-mobile-only' : ''}`}
                key={route.key}
                href={route.path}
                title={route.title}
                aria-label={route.title}
                aria-current={activeRoute === route.key ? 'page' : undefined}
                onClick={(event) => handleLinkClick(event, route.key)}
              >
                <RouteIcon route={route.key} />
                <span className="sidebar-link-label">{route.label}</span>
              </a>
            ))}
          </nav>

          <button className="sidebar-logout" type="button" onClick={onLogout}>
            <svg className="sidebar-logout-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
            </svg>
            <span className="sidebar-logout-label">Cerrar sesión</span>
          </button>

          <div className="sidebar-account">
            <div className="sidebar-user">
              <span className="sidebar-user-avatar" aria-hidden="true">
                <RoleIcon role={user.rol} />
              </span>
              <span className="sidebar-user-meta">
                <strong className="sidebar-user-name-text">{user.nombre}</strong>
                <span className="sidebar-user-role">{roleLabel}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <button
        className="sidebar-menu-toggle"
        type="button"
        onClick={onToggleMobile}
        aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={mobileOpen}
        aria-controls="main-navigation"
      >
        <svg className="sidebar-menu-toggle-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m15 6-6 6 6 6" />
        </svg>
      </button>

      {headerAction && (
        <button
          className="sidebar-header-action"
          type="button"
          onClick={headerAction.onClick}
          aria-label={headerAction.label}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m7 7 10 10M17 7 7 17" />
          </svg>
        </button>
      )}

      <div
        className="sidebar-scrim"
        role="presentation"
        onClick={() => {
          if (mobileOpen) onToggleMobile()
        }}
      />
    </aside>
  )
}
