import { routes } from '../routes.ts'
import { FolderIcon, HomeIcon } from './icons.tsx'

export const navigation = [
  { name: 'Home', href: routes.home.href(), icon: HomeIcon },
  { name: 'Projects', href: routes.projects.index.href(), icon: FolderIcon },
]

export const userNavigation = [
  { name: 'Your profile', href: '#' },
  { name: 'Sign out', href: '#' },
]

export function isCurrent(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(href + '/')
}
