import { X, Pin, Clock, Tag, ExternalLink } from 'lucide-react'
import { useUIStore, useNotesStore } from '@/stores'
import { cn, formatRelativeTime } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'

export function RightPanel() {
  const { rightPanelOpen, selectedNoteId, toggleRightPanel, setSelectedNote } = useUIStore()
  const { notes } = useNotesStore()
  
  const selectedNote = notes.find((n) => n.id === selectedNoteId)

  return (
    <AnimatePresence>
      {rightPanelOpen && (
        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed right-0 top-0 h-screen w-80 bg-surface border-l border-border z-40 flex flex-col"
        >
          {/* Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-border">
            <span className="text-sm font-medium text-text-secondary">Note Inspector</span>
            <button
              onClick={() => setSelectedNote(null)}
              className="p-1 text-text-muted hover:text-text-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          {selectedNote ? (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Title */}
              <h2 className="text-h3 text-text-primary">{selectedNote.title}</h2>

              {/* Meta */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-text-muted">
                  <Clock className="w-4 h-4" />
                  <span>{formatRelativeTime(selectedNote.created_at)}</span>
                </div>
                {selectedNote.source_url && (
                  <div className="flex items-center gap-2 text-text-muted">
                    <ExternalLink className="w-4 h-4" />
                    <a
                      href={selectedNote.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet hover:underline truncate"
                    >
                      {selectedNote.source_url}
                    </a>
                  </div>
                )}
              </div>

              {/* Tags */}
              {selectedNote.tags && selectedNote.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {selectedNote.tags.map((tag) => (
                    <Badge key={tag.id} variant="violet">
                      {tag.name}
                    </Badge>
                  ))}
                </div>
              )}

              {/* Summary */}
              {selectedNote.summary && (
                <div className="p-3 bg-surface-elevated rounded-lg">
                  <p className="text-sm text-text-secondary">{selectedNote.summary}</p>
                </div>
              )}

              {/* Content Preview */}
              <div className="prose prose-invert prose-sm">
                <p className="text-text-secondary whitespace-pre-wrap">
                  {selectedNote.content.slice(0, 500)}
                  {selectedNote.content.length > 500 && '...'}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-text-muted text-sm">
              Select a note to inspect
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
