import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

const agents = [
  { id: 'athena', name: 'Athena', role: 'Orchestrator', status: 'online', division: 'Meta' },
  { id: 'sterling', name: 'Sterling', role: 'Finance', status: 'online', division: 'Finance' },
  { id: 'vesper', name: 'Vesper', role: 'Researcher', status: 'online', division: 'Research' },
  { id: 'felicity', name: 'Felicity', role: 'Coder', status: 'online', division: 'Engineering' },
  { id: 'sentinel', name: 'Sentinel', role: 'World Monitor', status: 'online', division: 'Special' },
  { id: 'nexus', name: 'Nexus', role: 'Security', status: 'busy', division: 'Infrastructure' },
  { id: 'prometheus', name: 'Prometheus', role: 'Infrastructure', status: 'online', division: 'Infrastructure' },
  { id: 'apollo', name: 'Apollo', role: 'Sales', status: 'online', division: 'Sales' },
  { id: 'diana', name: 'Diana', role: 'Data Analyst', status: 'online', division: 'Operations' },
  { id: 'basil', name: 'Basil', role: 'Butler', status: 'online', division: 'Operations' },
  { id: 'themis', name: 'Themis', role: 'Legal', status: 'online', division: 'Governance' },
]

const activityData = [
  { time: '00:00', tasks: 12, agents: 4 },
  { time: '04:00', tasks: 8, agents: 3 },
  { time: '08:00', tasks: 25, agents: 8 },
  { time: '12:00', tasks: 42, agents: 11 },
  { time: '16:00', tasks: 38, agents: 10 },
  { time: '20:00', tasks: 22, agents: 6 },
]

const divisions = [
  { name: 'Meta', agents: 2, color: '#6366f1' },
  { name: 'Engineering', agents: 4, color: '#10b981' },
  { name: 'Research', agents: 3, color: '#f59e0b' },
  { name: 'Finance', agents: 1, color: '#ef4444' },
  { name: 'Operations', agents: 3, color: '#8b5cf6' },
  { name: 'Governance', agents: 2, color: '#ec4899' },
  { name: 'Infrastructure', agents: 3, color: '#06b6d4' },
]

function App() {
  const [view, setView] = useState('overview')

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h1>⚡ Athena OS</h1>
        <nav>
          <div className={`nav-item ${view === 'overview' ? 'active' : ''}`} onClick={() => setView('overview')}>
            Overview
          </div>
          <div className={`nav-item ${view === 'agents' ? 'active' : ''}`} onClick={() => setView('agents')}>
            Agents <span className="badge">{agents.length}</span>
          </div>
          <div className={`nav-item ${view === 'divisions' ? 'active' : ''}`} onClick={() => setView('divisions')}>
            Divisions
          </div>
          <div className={`nav-item ${view === 'tasks' ? 'active' : ''}`} onClick={() => setView('tasks')}>
            Tasks
          </div>
          <div className={`nav-item ${view === 'finance' ? 'active' : ''}`} onClick={() => setView('finance')}>
            Finance
          </div>
          <div className={`nav-item ${view === 'world' ? 'active' : ''}`} onClick={() => setView('world')}>
            World Monitor
          </div>
        </nav>
      </aside>

      <main className="main">
        {view === 'overview' && <Overview />}
        {view === 'agents' && <Agents />}
        {view === 'divisions' && <Divisions />}
        {view === 'tasks' && <Tasks />}
        {view === 'finance' && <Finance />}
        {view === 'world' && <World />}
      </main>
    </div>
  )
}

function Overview() {
  return (
    <>
      <div className="header">
        <h2>Command Center</h2>
        <span style={{color: 'var(--text-secondary)'}}>{new Date().toLocaleString()}</span>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Total Agents</div>
          <div className="value">26</div>
          <div className="change positive">+5 this week</div>
        </div>
        <div className="stat-card">
          <div className="label">Active Now</div>
          <div className="value">11</div>
          <div className="change positive">42% online</div>
        </div>
        <div className="stat-card">
          <div className="label">Tasks Today</div>
          <div className="value">167</div>
          <div className="change positive">+23%</div>
        </div>
        <div className="stat-card">
          <div className="label">Success Rate</div>
          <div className="value">94.2%</div>
          <div className="change positive">+2.1%</div>
        </div>
      </div>

      <div className="card">
        <h3>Activity Timeline</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={activityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3a" />
            <XAxis dataKey="time" stroke="#8888a0" />
            <YAxis stroke="#8888a0" />
            <Tooltip contentStyle={{background: '#1a1a24', border: '1px solid #2a2a3a'}} />
            <Area type="monotone" dataKey="tasks" stroke="#6366f1" fill="#6366f133" />
            <Area type="monotone" dataKey="agents" stroke="#10b981" fill="#10b98133" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3>Live Agents</h3>
        <div className="agent-grid">
          {agents.slice(0,6).map(agent => (
            <div key={agent.id} className="agent-card">
              <div className="name">{agent.name}</div>
              <div className="role">{agent.role}</div>
              <span className={`status ${agent.status}`}>{agent.status}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function Agents() {
  return (
    <>
      <div className="header"><h2>All Agents</h2></div>
      <div className="agent-grid">
        {agents.map(agent => (
          <div key={agent.id} className="agent-card">
            <div className="name">{agent.name}</div>
            <div className="role">{agent.role} • {agent.division}</div>
            <span className={`status ${agent.status}`}>{agent.status}</span>
            <div className="status-bar">
              {[1,1,1,1,0].map((v,i) => <span key={i} className={v?'active':''} />)}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function Divisions() {
  return (
    <>
      <div className="header"><h2>Divisions</h2></div>
      <div className="agent-grid">
        {divisions.map(d => (
          <div key={d.name} className="agent-card">
            <div className="name" style={{color: d.color}}>{d.name}</div>
            <div className="role">{d.agents} agents</div>
          </div>
        ))}
      </div>
    </>
  )
}

function Tasks() {
  return (
    <>
      <div className="header"><h2>Task Queue</h2></div>
      <div className="card">
        <p style={{color: 'var(--text-secondary)'}}>Task queue integration coming soon...</p>
      </div>
    </>
  )
}

function Finance() {
  return (
    <>
      <div className="header"><h2>Finance Dashboard</h2></div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Active Bids</div>
          <div className="value">10</div>
        </div>
        <div className="stat-card">
          <div className="label">Won This Month</div>
          <div className="value">$2,450</div>
        </div>
      </div>
    </>
  )
}

function World() {
  return (
    <>
      <div className="header"><h2>World Monitor</h2></div>
      <div className="card">
        <h3>Sentinel Briefing</h3>
        <p style={{color: 'var(--text-secondary)'}}>Live world events from worldmonitor.app</p>
        <iframe 
          src="https://www.worldmonitor.app" 
          style={{width: '100%', height: '400px', border: 'none', borderRadius: '8px', marginTop: '16px'}}
          title="World Monitor"
        />
      </div>
    </>
  )
}

export default App
