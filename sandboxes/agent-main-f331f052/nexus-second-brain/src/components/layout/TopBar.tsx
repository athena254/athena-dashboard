import { Search, Bell, Zap, Command } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useUIStore } from '@/stores'

export function TopBar() {
  const { sidebarCollapsed } = useUIStore()

  return (
    <header
      className={`fixed top-0 right-0 h-16 bg-surface/80 backdrop-blur-md border-b border-border z-30 flex items-center justify-between px-6 transition-all duration-300 ${
        sidebarCollapsed ? 'left-16' : 'left-60'
      }`}
    >
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-text-secondary text-sm">
        <span className="hover:text-text-primary cursor-pointer">Home</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <button className="flex items-center gap-2 px-3 py-2 bg-surface-elevated rounded-lg border border-border text-text-muted hover:text-text-secondary transition-colors">
          <Search className="w-4 h-4" />
          <span className="text-sm">Search...</span>
          <kbd className="ml-4 px-1.5 py-0.5 bg-background rounded text-xs flex items-center gap-0.5">
            <Command className="w-3 h-3" />K
          </kbd>
        </button>

        {/* Notifications */}
        <button className="relative p-2 text-text-secondary hover:text-text-primary transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-violet rounded-full" />
        </button>

        {/* Quick Capture */}
        <Button size="sm" className="animate-pulse-glow">
          <Zap className="w-4 h-4" />
          Capture
        </Button>
      </div>
    </header>
  )
}
