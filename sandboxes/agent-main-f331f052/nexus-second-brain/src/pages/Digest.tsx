import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, ThumbsUp, ThumbsDown, Flame, Sparkles, RotateCcw, Lightbulb, Link2, Calendar } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const sections = [
  {
    id: 'captured',
    icon: '📥',
    title: 'Captured Yesterday',
    content: 'You added 12 new pieces of knowledge yesterday, including notes on AI agents, React hooks, and TypeScript patterns.',
  },
  {
    id: 'synthesis',
    icon: '✦',
    title: 'AI Synthesis',
    content: 'Your recent notes on AI agents and automation workflows are showing strong connections. Consider exploring how Claude API relates to your React architecture notes — there\'s potential for a unified automation framework.',
  },
  {
    id: 'review',
    icon: '🔁',
    title: 'Review Queue',
    notes: [
      { title: 'Prompt Engineering Basics', reviewCount: 3 },
      { title: 'React useEffect Patterns', reviewCount: 2 },
      { title: 'Docker Compose Guide', reviewCount: 1 },
    ],
  },
  {
    id: 'gaps',
    icon: '🌱',
    title: 'Knowledge Gaps',
    topics: ['GraphQL', 'WebSockets', 'System Design'],
  },
  {
    id: 'connections',
    icon: '🔗',
    title: 'Suggested Connections',
    pairs: [
      ['AI Agents', 'Automation'],
      ['React', 'TypeScript'],
      ['FastAPI', 'PostgreSQL'],
    ],
  },
]

function Section({ section, isOpen, onToggle }: { section: typeof sections[0]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 hover:bg-surface-elevated transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{section.icon}</span>
          <span className="font-medium text-text-primary">{section.title}</span>
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5 text-text-muted" /> : <ChevronDown className="w-5 h-5 text-text-muted" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-4 pb-4">
              {section.content && (
                <p className="text-text-secondary">{section.content}</p>
              )}
              {section.notes && (
                <div className="space-y-2">
                  {section.notes.map((note, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-surface-elevated rounded-lg">
                      <span className="text-sm text-text-primary">{note.title}</span>
                      <Badge variant="warning">{note.reviewCount} reviews</Badge>
                    </div>
                  ))}
                </div>
              )}
              {section.topics && (
                <div className="flex flex-wrap gap-2">
                  {section.topics.map((topic) => (
                    <Badge key={topic} variant="error">{topic}</Badge>
                  ))}
                </div>
              )}
              {section.pairs && (
                <div className="space-y-2">
                  {section.pairs.map((pair, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 bg-surface-elevated rounded-lg">
                      <Link2 className="w-4 h-4 text-violet" />
                      <span className="text-sm text-text-primary">{pair[0]}</span>
                      <span className="text-text-muted">+</span>
                      <span className="text-sm text-text-primary">{pair[1]}</span>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Feedback */}
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
                <span className="text-sm text-text-muted">Was this helpful?</span>
                <button className="p-1 hover:bg-surface-elevated rounded">
                  <ThumbsUp className="w-4 h-4 text-text-muted" />
                </button>
                <button className="p-1 hover:bg-surface-elevated rounded">
                  <ThumbsDown className="w-4 h-4 text-text-muted" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Digest() {
  const [openSection, setOpenSection] = useState<string | null>('synthesis')

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Digest</h1>
          <p className="text-text-secondary mt-1">Your daily AI-powered review.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-warning/20 rounded-full">
            <Flame className="w-4 h-4 text-warning" />
            <span className="text-sm font-medium text-warning">12 day streak</span>
          </div>
          <Button variant="secondary" size="sm">
            <RotateCcw className="w-4 h-4" />
            Regenerate
          </Button>
        </div>
      </div>

      {/* Sections */}
      <Card>
        {sections.map((section) => (
          <Section
            key={section.id}
            section={section}
            isOpen={openSection === section.id}
            onToggle={() => setOpenSection(openSection === section.id ? null : section.id)}
          />
        ))}
      </Card>
    </div>
  )
}
