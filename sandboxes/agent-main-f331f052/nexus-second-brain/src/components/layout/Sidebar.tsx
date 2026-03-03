import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useUIStore } from '@/stores'
import {
  Home,
  Zap,
  Search,
  Network,
  MessageSquare,
  BookOpen,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const navItems = [
  { to: '/', icon: Home, label: 'Dashboard' },
  { to: '/capture', icon: Zap, label: 'Capture' },
  { to: '/search', icon: Search, label: 'Search' },
  { to: '/graph', icon: Network, label: 'Graph' },
  { to: '/chat', icon: MessageSquare, label: 'Chat' },
  { to: '/notebooks', icon: BookOpen, label: 'Notebooks' },
  { to: '/digest', icon: FileText, label: 'Digest' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore()

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-surface border-r border-border z-40',
        'flex flex-col transition-all duration-300',
        sidebarCollapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-border">
        <span className={cn(
          'font-mono text-violet font-bold tracking-wider',
          sidebarCollapsed ? 'text-xl' : 'text-2xl'
        )}>
          {sidebarCollapsed ? '⬡' : '⬡ NEXUS'}
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-4 py-3 mx-2 rounded-lg',
              'text-text-secondary hover:text-text-primary hover:bg-surface-elevated',
              'transition-all duration-200',
              isActive && 'bg-surface-elevated text-violet border-l-[3px] border-violet -ml-[2px]',
              sidebarCollapsed && 'justify-center px-2 mx-1'
            )}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!sidebarCollapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Collapse Toggle */}
      <button
        onClick={toggleSidebar}
        className="h-12 border-t border-border flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
      >
        {sidebarCollapsed ? (
          <ChevronRight className="w-5 h-5" />
        ) : (
          <ChevronLeft className="w-5 h-5" />
        )}
      </button>
    </aside>
  )
}
