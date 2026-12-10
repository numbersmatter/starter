import { clientEntry, css, on, type Handle } from 'remix/component'

import { BarsIcon, XMarkIcon } from './icons.tsx'
import { SidebarNav } from './sidebar-nav.tsx'
import { color } from './theme.ts'

export const MobileSidebar = clientEntry(
  import.meta.url,
  function MobileSidebar(handle: Handle<{ currentPath: string }>) {
    let open = false
    let setOpen = (value: boolean) => {
      open = value
      handle.update()
    }

    return () => (
      <div
        mix={[
          root,
          on('keydown', (event) => {
            if (open && event.key === 'Escape') setOpen(false)
          }),
        ]}
      >
        <button type="button" mix={[openButton, on('click', () => setOpen(true))]}>
          <span mix={srOnly}>Open sidebar</span>
          <BarsIcon />
        </button>
        <div
          style={{ visibility: open ? 'visible' : 'hidden', transitionDelay: open ? '0s' : '300ms' }}
          mix={overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
        >
          <div
            mix={[backdrop, on('click', () => setOpen(false))]}
            style={{ opacity: open ? 1 : 0 }}
          />
          <div mix={drawer} style={{ transform: open ? 'none' : 'translateX(-100%)' }}>
            <button type="button" mix={[closeButton, on('click', () => setOpen(false))]}>
              <span mix={srOnly}>Close sidebar</span>
              <XMarkIcon />
            </button>
            <SidebarNav currentPath={handle.props.currentPath} />
          </div>
        </div>
      </div>
    )
  },
)

const root = css({ display: 'contents' })

const srOnly = css({
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
})

const openButton = css({
  margin: '-0.625rem',
  padding: '0.625rem',
  border: 0,
  background: 'transparent',
  color: color.text,
  cursor: 'pointer',
  '@media (min-width: 1024px)': { display: 'none' },
})

const overlay = css({
  position: 'fixed',
  inset: 0,
  zIndex: 50,
  display: 'flex',
  transition: 'visibility 0s',
  '@media (min-width: 1024px)': { display: 'none' },
})

const backdrop = css({
  position: 'fixed',
  inset: 0,
  background: 'rgba(0, 0, 0, 0.6)',
  transition: 'opacity 300ms linear',
})

const drawer = css({
  position: 'relative',
  width: '100%',
  maxWidth: '20rem',
  marginRight: '4rem',
  transition: 'transform 300ms ease-in-out',
  background: '#111827',
})

const closeButton = css({
  position: 'absolute',
  top: '1.25rem',
  left: '100%',
  width: '4rem',
  display: 'flex',
  justifyContent: 'center',
  border: 0,
  background: 'transparent',
  color: color.sidebarTextActive,
  cursor: 'pointer',
})
