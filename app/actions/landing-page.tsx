import { Document } from "./document.tsx"




export function LandingPage(){
  return () =>{
    return (
      <Document title="Landing Page">
        <Sidebar />
        <MainContent />
      </Document>
    )
  }
}

function Sidebar(){
  return () => {
    return (
      <aside>
        <h2>Sidebar</h2>
      </aside>
    )
  }
}

function MainContent(){
  return () => {
    return (
      <main>
        <p>This is the main content area.</p>
      </main>
    )
  }
}