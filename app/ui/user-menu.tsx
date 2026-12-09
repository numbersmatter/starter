import { clientEntry, css, on, type Handle } from 'remix/component'

import { ChevronDownIcon } from './icons.tsx'
import { userNavigation } from './nav.ts'
import { color } from './theme.ts'

export const UserMenu = clientEntry(
  import.meta.url,
  function UserMenu(handle: Handle<{ name: string }>) {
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
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open ? 'true' : 'false'}
          mix={[trigger, on('click', () => setOpen(!open))]}
        >
          <span mix={avatar} aria-hidden="true">
            {handle.props.name.slice(0, 1)}
          </span>
          <span mix={nameStyle}>
            {handle.props.name}
            <ChevronDownIcon />
          </span>
        </button>
        {open ? (
          <>
            <div mix={[dismiss, on('click', () => setOpen(false))]} />
            <ul role="menu" mix={menu}>
              {userNavigation.map((item) => (
                <li key={item.name} role="none">
                  <a role="menuitem" href={item.href} mix={menuItem}>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    )
  },
)

const root = css({ position: 'relative' })

const trigger = css({
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  border: 0,
  background: 'transparent',
  cursor: 'pointer',
  padding: 0,
})

const avatar = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '2rem',
  height: '2rem',
  borderRadius: '9999px',
  background: color.primary,
  color: color.textOnPrimary,
  fontWeight: 600,
})

const nameStyle = css({
  display: 'none',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  fontWeight: 600,
  color: color.text,
  '@media (min-width: 1024px)': { display: 'flex' },
})

const dismiss = css({ position: 'fixed', inset: 0, zIndex: 10 })

const menu = css({
  position: 'absolute',
  right: 0,
  zIndex: 20,
  marginTop: '0.625rem',
  width: '8rem',
  padding: '0.5rem 0',
  listStyle: 'none',
  borderRadius: '0.375rem',
  background: color.surface,
  border: `1px solid ${color.border}`,
  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
})

const menuItem = css({
  display: 'block',
  padding: '0.25rem 0.75rem',
  fontSize: '0.875rem',
  lineHeight: '1.5rem',
  color: color.text,
  textDecoration: 'none',
  '&:hover, &:focus-visible': { background: color.surfaceMuted, outline: 'none' },
})
