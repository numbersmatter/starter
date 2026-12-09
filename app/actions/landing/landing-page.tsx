import { Document } from "../document.tsx"
import { css } from "remix/component"

export function LandingPage() {
  return () => {
    return (
      <Document title="Landing Page">
        <Sidebar />
        <MainContent />
      </Document>
    )
  }
}

function Sidebar() {
  return () => {
    return (
      <aside mix={sidebarStyle}>
        <div mix={sidebarInnerStyle}>
          <div
            mix={css({
              display: 'flex',
              flexShrink: 0,
              alignItems: 'center',
              height: '4rem',
            })}
          >

            <h2>Sidebar</h2>
          </div>

        </div>
      </aside>
    )
  }
}

const sidebarInnerStyle = css({
  display: 'flex',
  overflowY: 'auto',
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
  paddingBottom: '1rem',
  flexDirection: 'column',
  rowGap: '1.25rem',
  borderRightWidth: '1px',
  borderRightStyle: 'solid',
  backgroundColor: '#111827',
  borderColor: '#ffffff',
  height: '100%',
})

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

function MainContent() {
  return () => {
    return (
      <div mix={mainContentStyle}>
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
      </div>
    )
  }
}
const mainContentStyle = css({
  marginLeft: '0',
  '@media (min-width: 1024px)': {
    marginLeft: '18rem',
  },
})