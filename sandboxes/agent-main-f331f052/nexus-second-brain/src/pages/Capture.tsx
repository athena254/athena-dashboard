import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Link, File, Mic, Image, X, Upload, Sparkles, Check } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { useNotesStore } from '@/stores'
import type { Note, SourceType } from '@/types'

const tabs: { id: SourceType; icon: React.ElementType; label: string }[] = [
  { id: 'text', icon: FileText, label: 'Text' },
  { id: 'url', icon: Link, label: 'URL' },
  { id: 'file', icon: File, label: 'File' },
  { id: 'voice', icon: Mic, label: 'Voice' },
  { id: 'image', icon: Image, label: 'Image' },
]

const processingSteps = ['Extracting', 'Embedding', 'Tagging', 'Linking', 'Done']

export function Capture() {
  const [activeTab, setActiveTab] = useState<SourceType>('text')
  const [content, setContent] = useState('')
  const [url, setUrl] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')
  const [processing, setProcessing] = useState(false)
  const [currentStep, setCurrentStep] = useState(-1)
  
  const { addNote } = useNotesStore()

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()])
      setTagInput('')
    }
  }

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag))
  }

  const handleSubmit = async () => {
    if (!content.trim() && !url.trim()) return
    
    setProcessing(true)
    
    // Simulate processing pipeline
    for (let i = 0; i < processingSteps.length; i++) {
      setCurrentStep(i)
      await new Promise((resolve) => setTimeout(resolve, 600))
    }
    
    const newNote: Note = {
      id: Math.random().toString(36).substring(2, 15),
      user_id: 'user-1',
      title: content.slice(0, 50) || url.slice(0, 50),
      content,
      source_type: activeTab,
      source_url: url || undefined,
      importance: 0.5,
      is_pinned: false,
      created_at: new Date().toISOString(),
      review_count: 0,
      tags: tags.map((name) => ({ id: Math.random().toString(36), user_id: 'user-1', name, color: '#7B5CF0' })),
    }
    
    addNote(newNote)
    
    // Reset
    setContent('')
    setUrl('')
    setTags([])
    setProcessing(false)
    setCurrentStep(-1)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-h1 text-text-primary">Capture</h1>
        <p className="text-text-secondary mt-1">Add new knowledge to your brain.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-surface rounded-lg border border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-violet text-white'
                : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <AnimatePresence mode="wait">
            {activeTab === 'text' && (
              <motion.div
                key="text"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your note here... Markdown supported."
                  className="w-full h-64 bg-surface-elevated border border-border rounded-lg p-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-violet focus:ring-1 focus:ring-violet/50 resize-none"
                />
              </motion.div>
            )}

            {activeTab === 'url' && (
              <motion.div
                key="url"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Paste URL here..."
                  icon={<Link className="w-4 h-4" />}
                />
                {url && (
                  <div className="p-4 bg-surface-elevated rounded-lg border border-border">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 bg-violet/20 rounded-lg flex items-center justify-center">
                        <Link className="w-6 h-6 text-violet" />
                      </div>
                      <div>
                        <p className="text-text-primary font-medium">URL Preview</p>
                        <p className="text-sm text-text-muted">{url}</p>
                      </div>
                    </div>
                  </div>
                )}
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Add notes or context (optional)..."
                  className="w-full h-32 bg-surface-elevated border border-border rounded-lg p-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-violet focus:ring-1 focus:ring-violet/50 resize-none"
                />
              </motion.div>
            )}

            {activeTab === 'file' && (
              <motion.div
                key="file"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-violet/50 transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-text-muted mx-auto mb-4" />
                  <p className="text-text-primary font-medium mb-1">
                    Drag & drop files here
                  </p>
                  <p className="text-sm text-text-muted">
                    PDF, DOCX, TXT, CSV — max 50MB
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'voice' && (
              <motion.div
                key="voice"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center py-12"
              >
                <button className="w-24 h-24 rounded-full bg-violet/20 text-violet flex items-center justify-center mx-auto mb-4 hover:bg-violet/30 transition-colors animate-pulse">
                  <Mic className="w-10 h-10" />
                </button>
                <p className="text-text-primary font-medium mb-1">Click to record</p>
                <p className="text-sm text-text-muted">Speak your thoughts</p>
              </motion.div>
            )}

            {activeTab === 'image' && (
              <motion.div
                key="image"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-violet/50 transition-colors cursor-pointer">
                  <Image className="w-12 h-12 text-text-muted mx-auto mb-4" />
                  <p className="text-text-primary font-medium mb-1">
                    Upload or paste image
                  </p>
                  <p className="text-sm text-text-muted">
                    OCR will extract text automatically
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tags */}
          <div className="space-y-2">
            <label className="text-sm text-text-secondary">Tags</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="violet" removable onRemove={() => handleRemoveTag(tag)}>
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                placeholder="Add tags..."
                className="flex-1"
              />
              <Button variant="secondary" onClick={handleAddTag}>Add</Button>
            </div>
          </div>

          {/* Processing Indicator */}
          <AnimatePresence>
            {processing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Processing...</span>
                  <span className="text-text-muted">{processingSteps[currentStep]}</span>
                </div>
                <div className="h-1 bg-surface-elevated rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-violet to-cyan"
                    initial={{ width: '0%' }}
                    animate={{ width: `${((currentStep + 1) / processingSteps.length) * 100}%` }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit */}
          <Button
            onClick={handleSubmit}
            disabled={!content.trim() && !url.trim() || processing}
            className="w-full"
            size="lg"
          >
            {processing ? (
              <>Processing...</>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Add to Brain
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
