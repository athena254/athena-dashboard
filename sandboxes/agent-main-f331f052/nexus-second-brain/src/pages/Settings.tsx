import { useState } from 'react'
import { User, Link2, Sparkles, Palette, Bell, AlertTriangle, Check } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'

const tabs = [
  { id: 'account', icon: User, label: 'Account' },
  { id: 'integrations', icon: Link2, label: 'Integrations' },
  { id: 'ai', icon: Sparkles, label: 'AI' },
  { id: 'appearance', icon: Palette, label: 'Appearance' },
  { id: 'notifications', icon: Bell, label: 'Notifications' },
  { id: 'danger', icon: AlertTriangle, label: 'Danger Zone' },
]

export function Settings() {
  const [activeTab, setActiveTab] = useState('account')

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-h1 text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">Configure your brain.</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-48 flex-shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'bg-surface-elevated text-text-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated/50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'account' && (
            <Card>
              <CardContent className="p-6 space-y-6">
                <div>
                  <h2 className="text-h3 text-text-primary mb-4">Account Settings</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-text-secondary">Email</label>
                      <Input defaultValue="dis@example.com" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm text-text-secondary">Display Name</label>
                      <Input defaultValue="Dis" className="mt-1" />
                    </div>
                    <Button>Save Changes</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'integrations' && (
            <Card>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-h3 text-text-primary mb-4">Integrations</h2>
                {[
                  { name: 'Notion', description: 'Sync notes with Notion workspace', connected: false },
                  { name: 'Obsidian', description: 'Import from Obsidian vault', connected: true },
                  { name: 'Readwise', description: 'Import highlights from Readwise', connected: false },
                  { name: 'Telegram', description: 'Send captures via Telegram bot', connected: true },
                ].map((integration) => (
                  <div key={integration.name} className="flex items-center justify-between p-4 bg-surface-elevated rounded-lg">
                    <div>
                      <p className="font-medium text-text-primary">{integration.name}</p>
                      <p className="text-sm text-text-muted">{integration.description}</p>
                    </div>
                    <Button variant={integration.connected ? 'secondary' : 'primary'} size="sm">
                      {integration.connected ? 'Disconnect' : 'Connect'}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeTab === 'ai' && (
            <Card>
              <CardContent className="p-6 space-y-6">
                <h2 className="text-h3 text-text-primary mb-4">AI Configuration</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-text-secondary">AI Model</label>
                    <select className="mt-1 w-full bg-surface border border-border rounded-lg px-4 py-2 text-text-primary">
                      <option>Claude Sonnet 4</option>
                      <option>GPT-4o</option>
                      <option>Gemini Pro</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-text-secondary">Embedding Model</label>
                    <select className="mt-1 w-full bg-surface border border-border rounded-lg px-4 py-2 text-text-primary">
                      <option>text-embedding-3-large</option>
                      <option>text-embedding-3-small</option>
                      <option>ada-002</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-text-secondary">Tag Sensitivity</label>
                    <input type="range" min="0" max="100" defaultValue="70" className="mt-2 w-full" />
                    <div className="flex justify-between text-xs text-text-muted mt-1">
                      <span>Strict</span>
                      <span>Loose</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-text-secondary">Digest Delivery Time</label>
                    <Input type="time" defaultValue="08:00" className="mt-1" />
                  </div>
                  <Button>Save Settings</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'appearance' && (
            <Card>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-h3 text-text-primary mb-4">Appearance</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-text-secondary">Theme</label>
                    <div className="flex gap-2 mt-2">
                      {['Dark', 'Light', 'System'].map((theme) => (
                        <button
                          key={theme}
                          className={`px-4 py-2 rounded-lg text-sm ${
                            theme === 'Dark'
                              ? 'bg-violet text-white'
                              : 'bg-surface-elevated text-text-secondary hover:text-text-primary'
                          }`}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-text-secondary">Accent Color</label>
                    <div className="flex gap-2 mt-2">
                      {['#7B5CF0', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'].map((color) => (
                        <button
                          key={color}
                          className={`w-8 h-8 rounded-full ${
                            color === '#7B5CF0' ? 'ring-2 ring-white ring-offset-2 ring-offset-surface' : ''
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-h3 text-text-primary mb-4">Notifications</h2>
                {[
                  { label: 'Digest notifications', description: 'Daily AI synthesis', enabled: true },
                  { label: 'Bid acceptances', description: 'When you win a gig', enabled: true },
                  { label: 'Mention alerts', description: 'When you\'re mentioned', enabled: false },
                  { label: 'Weekly summary', description: 'Every Friday', enabled: true },
                ].map((notification) => (
                  <div key={notification.label} className="flex items-center justify-between p-4 bg-surface-elevated rounded-lg">
                    <div>
                      <p className="font-medium text-text-primary">{notification.label}</p>
                      <p className="text-sm text-text-muted">{notification.description}</p>
                    </div>
                    <button
                      className={`w-12 h-6 rounded-full transition-colors ${
                        notification.enabled ? 'bg-violet' : 'bg-border'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          notification.enabled ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {activeTab === 'danger' && (
            <Card className="border-error/30">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-h3 text-error mb-4">Danger Zone</h2>
                <div className="p-4 bg-error/10 border border-error/30 rounded-lg">
                  <p className="text-sm text-text-secondary mb-4">
                    These actions are irreversible. Please be certain.
                  </p>
                  <div className="space-y-3">
                    <Button variant="danger" className="w-full">Export All Data (JSON)</Button>
                    <Button variant="danger" className="w-full">Export All Data (Markdown)</Button>
                    <Button variant="danger" className="w-full">Delete Account</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
