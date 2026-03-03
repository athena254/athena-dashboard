export type SourceType = 'text' | 'url' | 'file' | 'voice' | 'image'

export interface Note {
  id: string
  user_id: string
  title: string
  content: string
  summary?: string
  source_url?: string
  source_type: SourceType
  file_path?: string
  importance: number
  content_type?: string
  notebook_id?: string
  is_pinned: boolean
  created_at: string
  last_reviewed_at?: string
  review_count: number
  tags?: Tag[]
}

export interface Tag {
  id: string
  user_id: string
  name: string
  color: string
}

export interface Notebook {
  id: string
  user_id: string
  name: string
  color?: string
  icon?: string
  created_at: string
}

export interface Connection {
  id: string
  user_id: string
  note_a_id: string
  note_b_id: string
  strength: number
  type: 'semantic' | 'manual' | 'temporal' | 'entity'
  created_at: string
}

export interface ChatSession {
  id: string
  user_id: string
  title: string
  mode: 'general' | 'research' | 'summarize' | 'brainstorm'
  created_at: string
}

export interface ChatMessage {
  id: string
  session_id: string
  role: 'user' | 'assistant'
  content: string
  cited_notes: string[]
  created_at: string
}

export interface Digest {
  id: string
  user_id: string
  content: {
    captured: { count: number; notes: Note[] }
    synthesis: string
    review: Note[]
    gaps: string[]
    connections: [string, string][]
    weekly?: string
  }
  generated_at: string
  read_at?: string
  feedback?: { [key: string]: 'up' | 'down' }
}

export interface GraphNode {
  id: string
  title: string
  type: SourceType
  topic?: string
  connectionCount: number
  x?: number
  y?: number
}

export interface GraphEdge {
  source: string
  target: string
  strength: number
  type: 'semantic' | 'manual' | 'temporal'
}
