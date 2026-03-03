import { useState } from 'react'
import { Plus, Folder, MoreVertical, Pencil, Trash2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const mockNotebooks = [
  { id: '1', name: 'AI & ML', color: '#7B5CF0', icon: '🤖', noteCount: 45 },
  { id: '2', name: 'Frontend', color: '#06B6D4', icon: '💅', noteCount: 32 },
  { id: '3', name: 'Backend', color: '#10B981', icon: '⚙️', noteCount: 28 },
  { id: '4', name: 'Projects', color: '#F59E0B', icon: '📁', noteCount: 15 },
  { id: '5', name: 'Reading List', color: '#EF4444', icon: '📚', noteCount: 23 },
]

export function Notebooks() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Notebooks</h1>
          <p className="text-text-secondary mt-1">Organize your knowledge.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4" />
          New Notebook
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockNotebooks.map((notebook) => (
          <Card key={notebook.id} hover className="cursor-pointer group">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: `${notebook.color}20` }}
                  >
                    {notebook.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-text-primary">{notebook.name}</h3>
                    <p className="text-sm text-text-muted">{notebook.noteCount} notes</p>
                  </div>
                </div>
                <button className="p-1 text-text-muted hover:text-text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* New Notebook Card */}
        <Card className="border-dashed cursor-pointer hover:border-violet/50 transition-colors">
          <CardContent className="p-4 h-full flex items-center justify-center min-h-[100px]">
            <div className="text-center">
              <Plus className="w-8 h-8 text-text-muted mx-auto mb-2" />
              <p className="text-sm text-text-muted">Create Notebook</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
