import { create } from 'zustand'
import type { Note, Tag, Notebook, ChatSession, GraphNode, GraphEdge } from '@/types'

interface NotesState {
  notes: Note[]
  setNotes: (notes: Note[]) => void
  addNote: (note: Note) => void
  updateNote: (id: string, updates: Partial<Note>) => void
  deleteNote: (id: string) => void
}

export const useNotesStore = create<NotesState>((set) => ({
  notes: [],
  setNotes: (notes) => set({ notes }),
  addNote: (note) => set((state) => ({ notes: [note, ...state.notes] })),
  updateNote: (id, updates) => set((state) => ({
    notes: state.notes.map((n) => (n.id === id ? { ...n, ...updates } : n)),
  })),
  deleteNote: (id) => set((state) => ({
    notes: state.notes.filter((n) => n.id !== id),
  })),
}))

interface TagsState {
  tags: Tag[]
  setTags: (tags: Tag[]) => void
  addTag: (tag: Tag) => void
}

export const useTagsStore = create<TagsState>((set) => ({
  tags: [],
  setTags: (tags) => set({ tags }),
  addTag: (tag) => set((state) => ({ tags: [...state.tags, tag] })),
}))

interface UIState {
  sidebarCollapsed: boolean
  rightPanelOpen: boolean
  selectedNoteId: string | null
  toggleSidebar: () => void
  toggleRightPanel: () => void
  setSelectedNote: (id: string | null) => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  rightPanelOpen: false,
  selectedNoteId: null,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  toggleRightPanel: () => set((state) => ({ rightPanelOpen: !state.rightPanelOpen })),
  setSelectedNote: (id) => set({ selectedNoteId: id, rightPanelOpen: !!id }),
}))

interface GraphState {
  nodes: GraphNode[]
  edges: GraphEdge[]
  setGraph: (nodes: GraphNode[], edges: GraphEdge[]) => void
  hoveredNode: string | null
  setHoveredNode: (id: string | null) => void
}

export const useGraphStore = create<GraphState>((set) => ({
  nodes: [],
  edges: [],
  setGraph: (nodes, edges) => set({ nodes, edges }),
  hoveredNode: null,
  setHoveredNode: (id) => set({ hoveredNode: id }),
}))

interface ChatState {
  sessions: ChatSession[]
  activeSessionId: string | null
  setSessions: (sessions: ChatSession[]) => void
  setActiveSession: (id: string | null) => void
}

export const useChatStore = create<ChatState>((set) => ({
  sessions: [],
  activeSessionId: null,
  setSessions: (sessions) => set({ sessions }),
  setActiveSession: (id) => set({ activeSessionId: id }),
}))
