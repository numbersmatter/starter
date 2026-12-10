import type { Handle, RemixNode } from 'remix/component'
import { css } from 'remix/component'

import { BellIcon, SearchIcon } from './icons.tsx'
import { MobileSidebar } from './mobile-sidebar.tsx'
import { UserMenu } from './user-menu.tsx'
import { color } from './theme.ts'

export function Topbar(handle: Handle<{  mobileNav: RemixNode }>) {
  return () => (
    <header mix={bar}>
      {handle.props.mobileNav}
      {/* <MobileSidebar currentPath={handle.props.currentPath} /> */}
      <div aria-hidden="true" mix={mobileSeparator} />
      <div mix={inner}>
        <form action="/projects" method="GET" role="search" mix={searchForm}>
          <input name="search" placeholder="Search" aria-label="Search" mix={searchInput} />
          <span mix={searchIcon}>
            <SearchIcon />
          </span>
        </form>
        <div mix={actions}>
          <button type="button" mix={bell}>
            <span mix={srOnly}>View notifications</span>
            <BellIcon />
          </button>
          <div aria-hidden="true" mix={desktopSeparator} />
          <UserMenu name="Your Name" />
        </div>
      </div>
    </header>
  )
}

const bar = css({
  position: 'sticky',
  top: 0,
  zIndex: 40,
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  height: '4rem',
  boxSizing: 'border-box',
  padding: '0 1rem',
  background: color.bg,
  borderBottom: `1px solid ${color.border}`,
  '@media (min-width: 640px)': { padding: '0 1.5rem', gap: '1.5rem' },
  '@media (min-width: 1024px)': { padding: '0 2rem' },
})

const mobileSeparator = css({
  width: '1px',
  height: '1.5rem',
  background: color.border,
  '@media (min-width: 1024px)': { display: 'none' },
})

const desktopSeparator = css({
  display: 'none',
  width: '1px',
  height: '1.5rem',
  background: color.border,
  '@media (min-width: 1024px)': { display: 'block' },
})

const inner = css({ display: 'flex', flex: 1, alignSelf: 'stretch', gap: '1rem' })

const searchForm = css({ display: 'grid', flex: 1, gridTemplateColumns: '1fr' })

const searchInput = css({
  gridColumn: 1,
  gridRow: 1,
  width: '100%',
  boxSizing: 'border-box',
  border: 0,
  outline: 'none',
  background: 'transparent',
  paddingLeft: '2rem',
  font: 'inherit',
  color: color.text,
})

const searchIcon = css({
  gridColumn: 1,
  gridRow: 1,
  alignSelf: 'center',
  color: color.textMuted,
  pointerEvents: 'none',
  display: 'flex',
})

const actions = css({ display: 'flex', alignItems: 'center', gap: '1rem', '@media (min-width: 1024px)': { gap: '1.5rem' } })

const bell = css({
  margin: '-0.625rem',
  padding: '0.625rem',
  border: 0,
  background: 'transparent',
  color: color.textMuted,
  cursor: 'pointer',
  '&:hover': { color: color.text },
})

const srOnly = css({
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
})
