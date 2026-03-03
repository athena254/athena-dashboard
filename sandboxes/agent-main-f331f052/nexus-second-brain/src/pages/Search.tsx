import { useState } from 'react'
import { Search as SearchIcon, Filter, X, FileText, Link, Mic, Image } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useNotesStore, useUIStore } from '@/stores'

const typeIcons: Record<string, React.ElementType> = {
  text: FileText,
  url: Link,
  voice: Mic,
  image: Image,
  file: FileText,
}

const typeColors: Record<string, string> = {
  text: 'border-l-violet',
  url: 'border-l-cyan',
  voice: 'border-l-warning',
  image: 'border-l-success',
  file: 'border-l-text-muted',
}

export function Search() {
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState<'semantic' | 'exact' | 'ai'>('semantic')
  const { notes, setNotes } = useNotesStore()
  const { setSelectedNote } = useUIStore()

  // Mock search results
  const mockResults = [
    { id: '1', title: 'AI Agent Architecture', content: 'Building autonomous agents with Claude API...', source_type: 'text', relevance: 0.95, tags: ['ai', 'architecture'] },
    { id: '2', title: 'React Best Practices', content: 'Component composition patterns and hooks...', source_type: 'text', relevance: 0.87, tags: ['react', 'frontend'] },
    { id: '3', title: 'https://docs.anthropic.com', content: 'Claude API documentation and guides...', source_type: 'url', relevance: 0.82, tags: ['docs', 'api'] },
  ]

  const results = query ? mockResults : notes.length ? notes : mockResults

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-h1 text-text-primary">Search</h1>
        <p className="text-text-secondary mt-1">Find anything in your brain.</p>
      </div>

      {/* Search Bar */}
      <div className="flex gap-4">
        <div className="flex-1">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your knowledge..."
            icon={<SearchIcon className="w-5 h-5" />}
            className="h-14 text-lg"
          />
        </div>
        <Button variant="secondary" className="h-14 px-6">
          <Filter className="w-5 h-5" />
        </Button>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-2">
        {(['semantic', 'exact', 'ai-powered'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m === 'ai-powered' ? 'ai' : m)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              mode === m || (m === 'ai-powered' && mode === 'ai')
                ? 'bg-violet text-white'
                : 'bg-surface-elevated text-text-secondary hover:text-text-primary'
            }`}
          >
            {m === 'ai-powered' ? 'AI-Powered' : m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results.map((note) => {
          const Icon = typeIcons[note.source_type] || FileText
          return (
            <Card
              key={note.id}
              hover
              className={`cursor-pointer border-l-4 ${typeColors[note.source_type] || 'border-l-violet'}`}
              onClick={() => setSelectedNote(note.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Icon className="w-5 h-5 text-text-muted mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-text-primary truncate">{note.title}</h3>
                    <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                      {note.content}
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="flex-1 h-1 bg-surface-elevated rounded-full overflow-hidden">
                        <div
                          className="h-full bg-violet"
                          style={{ width: `${(note.relevance || 0.8) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-text-muted">
                        {Math.round((note.relevance || 0.8) * 100)}%
                      </span>
                    </div>
                    {(note.tags || []).length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {(note.tags || []).map((tag) => (
                          <Badge key={tag} variant="default">{tag}</Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {query && results.length === 0 && (
        <div className="text-center py-12">
          <SearchIcon className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <p className="text-text-secondary">No results found for "{query}"</p>
        </div>
      )}
    </div>
  )
}
