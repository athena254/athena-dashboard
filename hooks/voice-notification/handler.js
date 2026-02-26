/**
 * Voice Notification Hook Handler
 * Sends voice notifications for phase transitions
 */

const http = require('http');

const VOICE_SERVER_HOST = 'localhost';
const VOICE_SERVER_PORT = 8888;
const DEFAULT_VOICE_ID = 'pNInz6obpgDQGcFmaJgB';

// Phase transition messages
const PHASE_MESSAGES = {
  OBSERVE: 'Entering the Observe phase.',
  THINK: 'Entering the Think phase.',
  PLAN: 'Entering the Plan phase.',
  BUILD: 'Entering the Build phase.',
  EXECUTE: 'Entering the Execute phase.',
  VERIFY: 'Entering the Verify phase.',
  LEARN: 'Entering the Learn phase.',
  COMPLETE: 'Session complete.',
  ALGORITHM_ENTRY: 'Entering the P.A.I. algorithm.',
  REWORK: 'Re-entering algorithm. Rework iteration.'
};

// Check if voice notifications should be enabled
function isVoiceEnabled() {
  // Check explicit disable
  if (process.env.VOICE_ENABLED === 'false') {
    return false;
  }
  
  // Check if running in a terminal (main session indicator)
  // Subagents typically don't have TERM set
  if (!process.env.TERM) {
    return false;
  }
  
  return true;
}

// Check if this is a subagent context
function isSubagent() {
  // Subagents often have specific env vars set
  return process.env.SUBAGENT === 'true' || 
         process.env.IS_SUBAGENT === 'true' ||
         !process.env.TERM;
}

// Detect phase from command output
function detectPhaseFromOutput(output) {
  if (!output || typeof output !== 'string') return null;
  const lower = output.toLowerCase();
  
  // Check for voice notification curl commands
  if (!lower.includes('localhost:8888') || !lower.includes('/notify')) {
    return null;
  }
  
  // Check for algorithm entry
  if (lower.includes('entering the pai algorithm') || 
      lower.includes('entering the p.a.i. algorithm')) {
    return 'ALGORITHM_ENTRY';
  }
  
  // Check for phase transitions
  const phases = ['OBSERVE', 'THINK', 'PLAN', 'BUILD', 'EXECUTE', 'VERIFY', 'LEARN'];
  for (const phase of phases) {
    if (lower.includes(`entering the ${phase.toLowerCase()} phase`)) {
      return phase;
    }
  }
  
  return null;
}

// Send voice notification
async function sendVoiceNotification(message, voiceId = DEFAULT_VOICE_ID) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      message,
      voice_id: voiceId
    });
    
    const options = {
      hostname: VOICE_SERVER_HOST,
      port: VOICE_SERVER_PORT,
      path: '/notify',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      },
      timeout: 2000
    };
    
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ success: true });
        } else {
          resolve({ success: false, error: `HTTP ${res.statusCode}` });
        }
      });
    });
    
    req.on('error', (e) => {
      // Voice server unavailable - graceful degradation
      resolve({ success: false, error: e.message });
    });
    
    req.on('timeout', () => {
      req.destroy();
      resolve({ success: false, error: 'timeout' });
    });
    
    req.write(payload);
    req.end();
  });
}

// Main handler
async function handle(payload) {
  // Gate: Check if voice notifications enabled
  if (!isVoiceEnabled()) {
    return { success: true, skipped: true, reason: 'voice_disabled' };
  }
  
  // Gate: Skip for subagents
  if (isSubagent()) {
    return { success: true, skipped: true, reason: 'subagent_context' };
  }
  
  const { event, data } = payload;
  
  if (event !== 'command:complete') {
    return { success: true };
  }
  
  const { toolName, toolResult } = data || {};
  
  // Only process Bash commands (where voice curls appear)
  if (toolName !== 'Bash') {
    return { success: true };
  }
  
  // Detect phase from output
  const phase = detectPhaseFromOutput(toolResult);
  if (!phase) {
    return { success: true };
  }
  
  // Get message for phase
  const message = PHASE_MESSAGES[phase];
  if (!message) {
    return { success: true };
  }
  
  // Send notification
  const voiceId = process.env.PAI_VOICE_ID || DEFAULT_VOICE_ID;
  const result = await sendVoiceNotification(message, voiceId);
  
  if (result.success) {
    process.stderr.write(`[VoiceNotification] Sent: "${message}"\n`);
  } else {
    process.stderr.write(`[VoiceNotification] Failed: ${result.error}\n`);
  }
  
  return { success: true, notificationSent: result.success };
}

module.exports = { handle };
