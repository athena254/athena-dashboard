import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Send, Paperclip, Sparkles, MessageSquare } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { useChatStore } from '@/stores'
import { formatRelativeTime } from '@/lib/utils'

const mockSessions = [
  { id: '1', title: 'AI Agents Discussion', mode: 'general', created_at: new Date().toISOString() },
  { id: '2', title: 'React Architecture Research', mode: 'research', created_at: new Date(Date.now() - 3600000).toISOString() },
  { id: '3', title: 'Project Summary', mode: 'summarize', created_at: new Date(Date.now() - 7200000).toISOString() },
]

const mockMessages = [
  { id: '1', role: 'user', content: 'What do I know about AI agents?', created_at: new Date().toISOString() },
  { id: '2', role: 'assistant', content: 'Based on your notes, you\'ve captured several items about AI agents:\n\n• **AI Agent Architecture** - You have notes about building autonomous agents with Claude API\n• **Prompt Engineering** - Multiple notes on effective prompting techniques\n• **Automation Workflows** - Notes about using AI for task automation\n\nWould you like me to elaborate on any of these?', cited_notes: ['AI Agents', 'Prompt Engineering'], created_at: new Date().toISOString() },
]

export function Chat() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(mockMessages)
  const [isStreaming, setIsStreaming] = useState(false)
  const [mode, setMode] = useState<'general' | 'research' | 'summarize' | 'brainstorm'>('general')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const { sessions, activeSessionId, setActiveSession, setSessions } = useChatStore()

  useEffect(() => {
    setSessions(mockSessions)
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    
    const newUserMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: input,
      cited_notes: [],
      created_at: new Date().toISOString(),
    }
    
    setMessages([...messages, newUserMessage])
    setInput('')
    setIsStreaming(true)
    
    // Simulate streaming response
    setTimeout(() => {
      setIsStreaming(false)
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: 'I\'m analyzing your knowledge base to answer that...',
        cited_notes: ['AI Agents', 'React'],
        created_at: new Date().toISOString(),
      }])
    }, 2000)
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Sessions Sidebar */}
      <div className="w-72 flex-shrink-0">
        <Card className="h-full flex flex-col">
          <div className="p-4 border-b border-border">
            <Button className="w-full" size="sm">
              <Plus className="w-4 h-4" />
              New Chat
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {(sessions.length ? sessions : mockSessions).map((session) => (
              <button
                key={session.id}
                onClick={() => setActiveSession(session.id)}
                className={`w-full text-left p-3 rounded-lg transition-colors ${
                  activeSessionId === session.id
                    ? 'bg-surface-elevated'
                    : 'hover:bg-surface-elevated/50'
                }`}
              >
                <div className="flex items-start gap-2">
                  <MessageSquare className="w-4 h-4 text-text-muted mt-0.5" />
                  <div>
                    <p className="text-sm text-text-primary truncate">{session.title}</p>
                    <p className="text-xs text-text-muted">{formatRelativeTime(session.created_at)}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Mode Selector */}
        <div className="flex gap-2 mb-4">
          {(['general', 'research', 'summarize', 'brainstorm'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                mode === m
                  ? 'bg-violet text-white'
                  : 'bg-surface-elevated text-text-secondary hover:text-text-primary'
              }`}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>

        {/* Messages */}
        <Card className="flex-1 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
                    msg.role === 'user'
                      ? 'bg-violet text-white'
                      : 'bg-surface-elevated text-text-primary'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                  {msg.role === 'assistant' && msg.cited_notes.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-border/50">
                      <p className="text-xs text-text-muted mb-1">Based on {msg.cited_notes.length} notes:</p>
                      <div className="flex flex-wrap gap-1">
                        {msg.cited_notes.map((note) => (
                          <Badge key={note} variant="violet">{note}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
            {isStreaming && (
              <div className="flex justify-start">
                <div className="bg-surface-elevated rounded-2xl px-4 py-2.5">
                  <span className="animate-pulse text-text-muted">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Button variant="secondary" size="sm">
                <Paperclip className="w-4 h-4" />
              </Button>
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                placeholder="Ask anything..."
                className="flex-1"
              />
              <Button onClick={handleSend} disabled={!input.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
