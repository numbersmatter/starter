import type { Handle, RemixNode } from 'remix/component'
import { css } from "remix/component"


type AppSidebarShellProps = {
  sidebar: RemixNode,
  topbar: RemixNode,
  children?: RemixNode,
}


export function AppSidebarShell(handle: Handle<AppSidebarShellProps>) {
  return () => {
    return (
      <div>
        <aside mix={sidebarStyle}>
          {handle.props.sidebar}
        </aside>
        <div mix={mainContentStyle}>
          {handle.props.topbar}
          {handle.props.children}
        </div>
      </div>
    )
  }
}




const sidebarStyle = css({
  display: 'block',
  '@media (min-width: 1024px)': {
    display: 'block',
    position: 'fixed',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    top: 0,
    bottom: 0,
    left: 0,
    zIndex: 50,
    width: '18rem',
    height: '100%',
  },
})

const mainContentStyle = css({
  marginLeft: '0',
  '@media (min-width: 1024px)': {
    marginLeft: '18rem',
  },
})