import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { RightPanel } from './RightPanel'
import { useUIStore } from '@/stores'
import { cn } from '@/lib/utils'

export function Layout() {
  const { sidebarCollapsed, rightPanelOpen } = useUIStore()

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />
      <RightPanel />
      
      <main
        className={cn(
          'pt-16 min-h-screen transition-all duration-300',
          sidebarCollapsed ? 'pl-16' : 'pl-60',
          rightPanelOpen ? 'pr-80' : 'pr-0'
        )}
      >
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
