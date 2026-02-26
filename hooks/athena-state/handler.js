/**
 * Athena State Hook Handler
 * Tracks algorithm phases, criteria, and session state
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const STATE_DIR = path.join(os.homedir(), '.openclaw', 'workspace', 'memory', 'state', 'algorithms');
const SESSION_NAMES_PATH = path.join(os.homedir(), '.openclaw', 'workspace', 'memory', 'state', 'session-names.json');

// Phase configuration
const PHASES = ['OBSERVE', 'THINK', 'PLAN', 'BUILD', 'EXECUTE', 'VERIFY', 'LEARN', 'COMPLETE'];
const PHASE_COLORS = {
  OBSERVE: '#2563eb',
  THINK: '#7c3aed',
  PLAN: '#0891b2',
  BUILD: '#059669',
  EXECUTE: '#d97706',
  VERIFY: '#dc2626',
  LEARN: '#4b5563',
  COMPLETE: '#10b981'
};
const PHASE_SYMBOLS = {
  OBSERVE: '👁️',
  THINK: '🧠',
  PLAN: '📋',
  BUILD: '🔨',
  EXECUTE: '⚡',
  VERIFY: '✓',
  LEARN: '📚',
  COMPLETE: '✅'
};

// Ensure state directory exists
function ensureStateDir() {
  if (!fs.existsSync(STATE_DIR)) {
    fs.mkdirSync(STATE_DIR, { recursive: true });
  }
}

// Read session state
function readState(sessionId) {
  ensureStateDir();
  const statePath = path.join(STATE_DIR, `${sessionId}.json`);
  if (fs.existsSync(statePath)) {
    try {
      return JSON.parse(fs.readFileSync(statePath, 'utf-8'));
    } catch (e) {
      return null;
    }
  }
  return null;
}

// Write session state
function writeState(state) {
  ensureStateDir();
  const statePath = path.join(STATE_DIR, `${state.sessionId}.json`);
  fs.writeFileSync(statePath, JSON.stringify(state, null, 2), 'utf-8');
}

// Get session name from names file
function getSessionName(sessionId) {
  try {
    if (fs.existsSync(SESSION_NAMES_PATH)) {
      const names = JSON.parse(fs.readFileSync(SESSION_NAMES_PATH, 'utf-8'));
      return names[sessionId] || sessionId.slice(0, 8);
    }
  } catch (e) {}
  return sessionId.slice(0, 8);
}

// Initialize new session state
function initSessionState(sessionId) {
  const now = Date.now();
  return {
    sessionId,
    active: true,
    taskDescription: getSessionName(sessionId),
    currentPhase: 'OBSERVE',
    phaseStartedAt: now,
    algorithmStartedAt: now,
    sla: 'Standard',
    criteria: [],
    agents: [],
    capabilities: ['Task Tool'],
    phaseHistory: [{ phase: 'OBSERVE', startedAt: now, criteriaCount: 0, agentCount: 0 }]
  };
}

// Detect phase from command output
function detectPhaseFromOutput(output) {
  if (!output) return null;
  const lower = output.toLowerCase();
  
  // Check for phase transition patterns
  for (const phase of PHASES) {
    if (lower.includes(`entering the ${phase.toLowerCase()} phase`)) {
      return phase;
    }
  }
  
  // Check for voice notification patterns
  if (lower.includes('localhost:8888') && lower.includes('/notify')) {
    for (const phase of PHASES) {
      if (lower.includes(phase.toLowerCase())) {
        return phase;
      }
    }
  }
  
  return null;
}

// Transition to new phase
function transitionPhase(state, newPhase) {
  const now = Date.now();
  const previousPhase = state.currentPhase;
  
  if (previousPhase === newPhase) return state;
  
  // Close out previous phase in history
  if (state.phaseHistory.length > 0) {
    const lastEntry = state.phaseHistory[state.phaseHistory.length - 1];
    lastEntry.endedAt = now;
    lastEntry.duration = now - lastEntry.startedAt;
    lastEntry.criteriaCount = state.criteria.length;
    lastEntry.agentCount = state.agents.length;
  }
  
  // Start new phase
  state.currentPhase = newPhase;
  state.phaseStartedAt = now;
  state.phaseHistory.push({
    phase: newPhase,
    startedAt: now,
    criteriaCount: state.criteria.length,
    agentCount: state.agents.length
  });
  
  // Update SLA based on criteria count
  if (state.sla === 'Standard') {
    const count = state.criteria.length;
    if (count >= 40) state.sla = 'Deep';
    else if (count >= 20) state.sla = 'Advanced';
    else if (count >= 12) state.sla = 'Extended';
  }
  
  return state;
}

// Parse criterion from text
function parseCriterion(text) {
  const patterns = [
    /ISC-(C\d+):\s*(.+)/,
    /ISC-(A\d+):\s*(.+)/,
    /ISC-([\w]+-\d+):\s*(.+)/,
    /^(C\d+):\s*(.+)/,
    /^(A\d+):\s*(.+)/
  ];
  
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return {
        id: match[1],
        description: match[2].trim(),
        type: match[1].startsWith('A') ? 'anti-criterion' : 'criterion',
        status: 'pending',
        createdInPhase: null
      };
    }
  }
  return null;
}

// Detect criteria from tool use
function detectCriteria(toolName, toolInput, toolResult, currentPhase) {
  const criteria = [];
  
  // Check task creation for criteria
  if (toolName === 'TaskCreate' && toolInput?.subject) {
    const criterion = parseCriterion(toolInput.subject);
    if (criterion) {
      criterion.createdInPhase = currentPhase;
      criteria.push(criterion);
    }
  }
  
  // Check task result for criteria
  if (toolResult && typeof toolResult === 'string') {
    const criterion = parseCriterion(toolResult);
    if (criterion) {
      criterion.createdInPhase = currentPhase;
      criteria.push(criterion);
    }
  }
  
  return criteria;
}

// Detect agent spawns
function detectAgentSpawn(toolName, toolInput) {
  if (toolName === 'Task' && toolInput) {
    return {
      name: toolInput.name || toolInput.description || 'unnamed',
      agentType: toolInput.subagent_type || 'general-purpose',
      task: toolInput.description || (toolInput.prompt ? toolInput.prompt.slice(0, 80) : null),
      spawnedAt: Date.now()
    };
  }
  return null;
}

// Update tab state file for terminal integration
function updateTabState(sessionId, phase) {
  const tabCachePath = path.join(os.homedir(), '.openclaw', 'workspace', 'memory', 'state', 'tab-cache.sh');
  const symbol = PHASE_SYMBOLS[phase] || '🔵';
  const color = PHASE_COLORS[phase] || '#3b82f6';
  const content = `# Tab State Cache
cached_session_id='${sessionId}'
cached_session_label='${getSessionName(sessionId)}'
cached_phase='${phase}'
cached_phase_color='${color}'
cached_phase_symbol='${symbol}'
`;
  fs.writeFileSync(tabCachePath, content, 'utf-8');
}

// Main handler
async function handle(payload) {
  const { event, sessionId, data } = payload;
  
  if (!sessionId) {
    return { success: true };
  }
  
  // Read or initialize state
  let state = readState(sessionId);
  if (!state) {
    state = initSessionState(sessionId);
  }
  
  // Reactivate if session was completed
  if (!state.active && event !== 'session:end') {
    state.active = true;
    delete state.completedAt;
    delete state.summary;
  }
  
  // Handle different events
  switch (event) {
    case 'command:new':
      // Could check for blocking conditions here
      break;
      
    case 'command:complete':
      const { toolName, toolInput, toolResult } = data || {};
      
      // Detect phase transitions
      const newPhase = detectPhaseFromOutput(toolResult);
      if (newPhase) {
        state = transitionPhase(state, newPhase);
        updateTabState(sessionId, newPhase);
        process.stderr.write(`[AthenaState] Phase transition: ${newPhase}\n`);
      }
      
      // Detect criteria
      const newCriteria = detectCriteria(toolName, toolInput, toolResult, state.currentPhase);
      if (newCriteria.length > 0) {
        state.criteria.push(...newCriteria);
        process.stderr.write(`[AthenaState] Added ${newCriteria.length} criteria\n`);
      }
      
      // Detect agent spawns
      const agentSpawn = detectAgentSpawn(toolName, toolInput);
      if (agentSpawn) {
        state.agents.push(agentSpawn);
        process.stderr.write(`[AthenaState] Agent spawned: ${agentSpawn.name}\n`);
      }
      break;
      
    case 'session:end':
      state.active = false;
      state.completedAt = Date.now();
      state.currentPhase = 'COMPLETE';
      process.stderr.write(`[AthenaState] Session ended\n`);
      break;
  }
  
  // Persist state
  writeState(state);
  
  return { success: true };
}

module.exports = { handle };
