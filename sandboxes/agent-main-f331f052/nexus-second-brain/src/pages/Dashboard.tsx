import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FileText, Link2, Tag, Zap, Sparkles, Clock, ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useNotesStore } from '@/stores'
import { formatRelativeTime, truncate } from '@/lib/utils'

// Stats card component
function StatCard({ icon: Icon, label, value, color, delay }: {
  icon: React.ElementType
  label: string
  value: number
  color: string
  delay: number
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 1200
    const steps = 60
    const increment = value / steps
    let current = 0
    
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
    >
      <Card hover className="relative overflow-hidden">
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${color}`} />
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-surface-elevated ${color.replace('from-', 'text-').replace(' to-', '/')}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{count}</p>
              <p className="text-sm text-text-muted">{label}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Activity feed item
function ActivityItem({ note }: { note: { id: string; title: string; source_type: string; created_at: string } }) {
  const icons: Record<string, string> = {
    text: '📝',
    url: '🔗',
    file: '📄',
    voice: '🎤',
    image: '🖼️',
  }

  return (
    <div className="flex items-start gap-3 p-3 hover:bg-surface-elevated rounded-lg transition-colors cursor-pointer group">
      <span className="text-lg">{icons[note.source_type] || '📝'}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-primary truncate group-hover:text-violet transition-colors">
          {note.title}
        </p>
        <p className="text-xs text-text-muted">{formatRelativeTime(note.created_at)}</p>
      </div>
    </div>
  )
}

export function Dashboard() {
  const { notes } = useNotesStore()
  const stats = {
    notes: notes.length || 247,
    sources: 89,
    topics: 34,
    insights: 12,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">
            Welcome back. Here's what's happening in your brain.
          </p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={FileText} label="Notes" value={stats.notes} color="from-violet to-violet/50" delay={0} />
        <StatCard icon={Link2} label="Sources" value={stats.sources} color="from-cyan to-cyan/50" delay={0.1} />
        <StatCard icon={Tag} label="Topics" value={stats.topics} color="from-success to-success/50" delay={0.2} />
        <StatCard icon={Sparkles} label="Insights" value={stats.insights} color="from-warning to-warning/50" delay={0.3} />
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="lg:col-span-2">
          <Card>
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h2 className="text-h3 text-text-primary">Recent Activity</h2>
              <Button variant="ghost" size="sm">
                View all <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <CardContent className="p-0">
              <div className="divide-y divide-border/50">
                {notes.length === 0 ? (
                  <>
                    <ActivityItem note={{ id: '1', title: 'AI Agent Architecture Notes', source_type: 'text', created_at: new Date().toISOString() }} />
                    <ActivityItem note={{ id: '2', title: 'https://anthropic.com/claude-3', source_type: 'url', created_at: new Date(Date.now() - 3600000).toISOString() }} />
                    <ActivityItem note={{ id: '3', title: 'Meeting Recording.wav', source_type: 'voice', created_at: new Date(Date.now() - 7200000).toISOString() }} />
                    <ActivityItem note={{ id: '4', title: 'Project Roadmap.pdf', source_type: 'file', created_at: new Date(Date.now() - 10800000).toISOString() }} />
                    <ActivityItem note={{ id: '5', title: 'Screenshot_2024.png', source_type: 'image', created_at: new Date(Date.now() - 14400000).toISOString() }} />
                  </>
                ) : (
                  notes.slice(0, 5).map((note) => (
                    <ActivityItem key={note.id} note={note} />
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Insight Card */}
        <div>
          <Card glow>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-violet" />
                <h3 className="text-h3 text-text-primary">Athena's Insight</h3>
              </div>
              <div className="space-y-3">
                <p className="text-sm text-text-secondary leading-relaxed">
                  Based on your recent captures about <span className="text-violet">AI agents</span> and{' '}
                  <span className="text-cyan">automation workflows</span>, you might want to explore
                  connecting these concepts to your productivity system notes.
                </p>
                <div className="flex flex-wrap gap-1">
                  <span className="px-2 py-0.5 bg-violet/20 text-violet text-xs rounded-full">#ai-agents</span>
                  <span className="px-2 py-0.5 bg-cyan/20 text-cyan text-xs rounded-full">#automation</span>
                  <span className="px-2 py-0.5 bg-surface-elevated text-text-muted text-xs rounded-full">#productivity</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Topic Clusters */}
          <Card className="mt-4">
            <CardContent className="p-4">
              <h3 className="text-sm font-medium text-text-secondary mb-3">Topic Clusters</h3>
              <div className="flex flex-wrap gap-2">
                {['AI Agents', 'React', 'TypeScript', 'Automation', 'Productivity'].map((topic) => (
                  <button
                    key={topic}
                    className="px-3 py-1.5 bg-surface-elevated rounded-lg text-sm text-text-secondary hover:text-violet hover:bg-violet/10 transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
