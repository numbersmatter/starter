import type { Handle, RemixNode } from 'remix/component'
import { css } from 'remix/component'
import { getContext } from 'remix/middleware/async-context'

import { SidebarNav } from './sidebar-nav.tsx'
import { DesktopSidebar } from './desktop-sidebar.tsx'
import { Topbar } from './topbar.tsx'

export function AppLayout(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let currentPath = new URL(getContext().request.url).pathname
    return (
      <div>
        <aside mix={desktopSidebar}>
          <DesktopSidebar currentPath={currentPath} />
        </aside>
        <div mix={content}>
          <Topbar currentPath={currentPath} />
          <main mix={main}>{handle.props.children}</main>
        </div>
      </div>
    )
  }
}

const desktopSidebar = css({
  display: 'none',
  '@media (min-width: 1024px)': {
    display: 'block',
    position: 'fixed',
    top: 0,
    bottom: 0,
    left: 0,
    zIndex: 50,
    width: '18rem',
  },
})

const content = css({ '@media (min-width: 1024px)': { paddingLeft: '18rem' } })

const main = css({ padding: '2.5rem 1rem', '@media (min-width: 640px)': { padding: '2.5rem 1.5rem' }, '@media (min-width: 1024px)': { padding: '2.5rem 2rem' } })
