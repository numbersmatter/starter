import type { Handle, RemixNode } from 'remix/component'
import { css } from 'remix/component'

import { color } from './theme.ts'

export const link = css({
  color: color.link,
  textDecoration: 'none',
  fontWeight: 600,
  '&:hover': { textDecoration: 'underline' },
})

const buttonBase = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  padding: '0.5rem 0.875rem',
  borderRadius: '0.375rem',
  border: '1px solid transparent',
  font: 'inherit',
  fontSize: '0.875rem',
  lineHeight: '1.5rem',
  fontWeight: 600,
  textDecoration: 'none',
  cursor: 'pointer',
  '&:disabled': { opacity: 0.6, cursor: 'default' },
} as const

export const buttonPrimary = css({
  ...buttonBase,
  background: color.primary,
  color: color.textOnPrimary,
  borderColor: color.primaryBorder,
  '&:hover': { background: color.primaryHover },
})

export const buttonSecondary = css({
  ...buttonBase,
  background: color.surface,
  color: color.text,
  borderColor: color.borderStrong,
  '&:hover': { background: color.surfaceMuted },
})

export const buttonDanger = css({
  ...buttonBase,
  background: color.danger,
  color: color.textOnDanger,
  '&:hover': { background: color.dangerHover },
})

export const card = css({
  background: color.surface,
  border: `1px solid ${color.border}`,
  borderRadius: '0.75rem',
  boxShadow: '0 1px 2px rgb(0 0 0 / 0.04)',
  overflow: 'hidden',
})

export const formStyle = css({
  display: 'grid',
  gap: '1.25rem',
  padding: '1.5rem',
  '& label': {
    display: 'grid',
    gap: '0.375rem',
    fontSize: '0.875rem',
    fontWeight: 600,
    color: color.text,
  },
  '& input, & textarea, & select': {
    font: 'inherit',
    fontWeight: 400,
    padding: '0.5rem 0.75rem',
    borderRadius: '0.375rem',
    border: `1px solid ${color.borderStrong}`,
    background: color.surface,
    color: color.text,
    '&:focus-visible': { outline: `2px solid ${color.focusRing}`, outlineOffset: '-1px' },
  },
  '& [role=alert]': {
    margin: 0,
    padding: '0.75rem 1rem',
    borderRadius: '0.375rem',
    border: `1px solid ${color.danger}`,
    color: color.danger,
    fontSize: '0.875rem',
  },
})

export function PageHeader(
  handle: Handle<{ title: string; description?: string; back?: { href: string; label: string }; actions?: RemixNode }>,
) {
  return () => {
    let { title, description, back, actions } = handle.props
    return (
      <div mix={css({ marginBottom: '1.5rem' })}>
        {back ? (
          <a href={back.href} mix={[link, css({ fontSize: '0.875rem' })]}>
            &larr; {back.label}
          </a>
        ) : null}
        <div
          mix={css({
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginTop: back ? '0.75rem' : 0,
          })}
        >
          <div>
            <h1 mix={css({ margin: 0, fontSize: '1.5rem', lineHeight: '2rem', color: color.text })}>{title}</h1>
            {description ? (
              <p mix={css({ margin: '0.25rem 0 0', color: color.textMuted, fontSize: '0.875rem' })}>{description}</p>
            ) : null}
          </div>
          {actions ? <div mix={css({ display: 'flex', gap: '0.75rem' })}>{actions}</div> : null}
        </div>
      </div>
    )
  }
}

const badgeColors: Record<string, string> = {
  planned: color.textMuted,
  active: color.success,
  done: color.link,
}

export function Badge(handle: Handle<{ status: string }>) {
  return () => {
    let c = badgeColors[handle.props.status] ?? color.textMuted
    return (
      <span
        mix={css({
          display: 'inline-block',
          padding: '0.125rem 0.5rem',
          borderRadius: '9999px',
          fontSize: '0.75rem',
          fontWeight: 600,
          border: '1px solid currentColor',
        })}
        style={{ color: c }}
      >
        {handle.props.status}
      </span>
    )
  }
}
