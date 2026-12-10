import type { Handle } from 'remix/component'
import { DesktopSidebar } from "../../ui/desktop-sidebar.tsx"
import { Document } from "../document.tsx"
import { css } from "remix/component"
import { Topbar } from "../../ui/topbar.tsx"
import { AppSidebarShell } from "../../ui/app-sidebar-shell.tsx"
import { SidebarNav } from "../../ui/sidebar-nav.tsx"

import { getContext } from 'remix/middleware/async-context'
import { MobileSidebar } from "../../ui/mobile-sidebar.tsx"

export function LandingPage() {
  return () => {
    let currentPath = new URL(getContext().request.url).pathname

    return (
      <Document title="Landing Page">
        <AppSidebarShell
          sidebar={<DesktopSidebar currentPath={currentPath} />}
          topbar={<TopNav currentPath={currentPath} />} 
        >
          <main>
            <div
              mix={css({
                paddingLeft: '1rem',
                paddingRight: '1rem',
                '@media (min-width: 640px)': {
                  paddingLeft: '1.5rem',
                  paddingRight: '1.5rem',
                },
                '@media (min-width: 1024px)': {
                  paddingLeft: '2rem',
                  paddingRight: '2rem',
                },
              })}
            >
              <p>This is the main content area.</p>
            </div>
          </main>

        </AppSidebarShell>
      </Document>
    )
  }
}


function TopNav (handle: Handle<{currentPath: string}>){
  return()=>{
    return <Topbar 
      mobileNav={<MobileSidebar currentPath={handle.props.currentPath} />} 
    />
    
  }
}

