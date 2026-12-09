import type { Handle } from 'remix/component'
import { css } from 'remix/component'

import { routes } from '../routes.ts'
import { isCurrent, navigation } from './nav.ts'
import { color } from './theme.ts'

export function SidebarNav(handle: Handle<{ currentPath: string }>) {
  return () => {
    let { currentPath } = handle.props
    return (
      <div mix={panel}>
        <a href={routes.home.href()} mix={brand}>
          <span mix={logo} aria-hidden="true">
            S
          </span>
          Starter
        </a>
        <nav aria-label="Main">
          <ul mix={list}>
            {navigation.map((item) => {
              let current = isCurrent(currentPath, item.href)
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    aria-current={current ? 'page' : undefined}
                    mix={link}
                    style={current ? { background: color.sidebarHover, color: color.sidebarTextActive } : undefined}
                  >
                    <item.icon />
                    {item.name}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    )
  }
}

const panel = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
  height: '100%',
  boxSizing: 'border-box',
  overflowY: 'auto',
  background: color.sidebarBg,
  padding: '0 1.5rem 1rem',
})

const brand = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  height: '4rem',
  flexShrink: 0,
  color: color.sidebarTextActive,
  fontWeight: 600,
  textDecoration: 'none',
})

const logo = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '2rem',
  height: '2rem',
  borderRadius: '0.5rem',
  background: color.primary,
  color: color.textOnPrimary,
})

const list = css({ listStyle: 'none', margin: '0 -0.5rem', padding: 0, display: 'grid', gap: '0.25rem' })

const link = css({
  display: 'flex',
  gap: '0.75rem',
  padding: '0.5rem',
  borderRadius: '0.375rem',
  fontSize: '0.875rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  color: color.sidebarText,
  textDecoration: 'none',
  '& svg': { flexShrink: 0 },
  '&:hover': { background: color.sidebarHover, color: color.sidebarTextActive },
})
