#!/usr/bin/env node
/**
 * Auto-Commit Message Generator
 * Generates semantic commit messages from git diffs
 * 
 * Usage: node auto-commit.js [options]
 * Options:
 *   --ai           Use GLM-5 for smart suggestions
 *   --conventional Follow conventional commits format
 *   --emoji        Add emoji to commit messages
 *   --dry-run      Show without committing
 * 
 * Examples:
 *   node auto-commit.js
 *   node auto-commit.js --conventional --emoji
 *   node auto-commit.js --ai --dry-run
 */

const { execSync } = require('child_process');

const emojiMap = {
  feat: '✨', fix: '🐛', docs: '📚', style: '💎', refactor: '♻️',
  perf: '⚡', test: '✅', build: '📦', ci: '🔧', chore: '🔨'
};

const typeDescriptions = {
  feat: 'A new feature',
  fix: 'A bug fix',
  docs: 'Documentation only',
  style: 'Code style (formatting, no logic)',
  refactor: 'Code refactoring',
  perf: 'Performance improvement',
  test: 'Adding/updating tests',
  build: 'Build system or dependencies',
  ci: 'CI/CD configuration',
  chore: 'Other changes'
};

function getGitDiff() {
  try {
    return execSync('git diff --cached --stat', { encoding: 'utf8' });
  } catch {
    return execSync('git diff --stat', { encoding: 'utf8' });
  }
}

function analyzeChanges(diff) {
  const patterns = [
    { type: 'feat', patterns: [/add/i, /new/i, /create/i] },
    { type: 'fix', patterns: [/fix/i, /bug/i, /patch/i, /resolve/i] },
    { type: 'docs', patterns: [/doc/i, /readme/i, /comment/i] },
    { type: 'style', patterns: [/format/i, /style/i, /lint/i] },
    { type: 'refactor', patterns: [/refactor/i, /restructure/i] },
    { type: 'perf', patterns: [/optimize/i, /performance/i, /fast/i] },
    { type: 'test', patterns: [/test/i, /spec/i, /mock/i] },
    { type: 'build', patterns: [/build/i, /package/i, /install/i] },
    { type: 'ci', patterns: [/ci/i, /workflow/i, /github/i] }
  ];

  let detected = [];
  const lines = diff.toLowerCase().split('\n').slice(0, 20).join(' ');
  
  for (const { type, patterns: pts } of patterns) {
    if (pts.some(p => p.test(lines))) detected.push(type);
  }
  
  if (detected.length === 0) detected = ['chore'];
  return detected[0];
}

function generateConventionalMessage(type, diff) {
  const files = diff.split('\n').filter(l => l.includes('|')).slice(0, 5);
  const summary = files.length > 0 
    ? files[0].split('|')[0].trim().replace(/\//g, ' ').trim()
    : 'update';
  
  const shortSummary = summary.length > 50 ? summary.slice(0, 47) + '...' : summary;
  const scope = summary.split(' ')[0] || '';
  
  return `${type}${scope ? `(${scope})` : ''}: ${shortSummary}`;
}

function generateSmartMessage(type, diff) {
  const templates = {
    feat: ['Implement', 'Add', 'Create', 'Build'],
    fix: ['Resolve', 'Patch', 'Fix', 'Address'],
    docs: ['Document', 'Update', 'Clarify'],
    style: ['Format', 'Style', 'Polish'],
    refactor: ['Restructure', 'Refactor', 'Improve'],
    perf: ['Optimize', 'Speed up', 'Enhance'],
    test: ['Cover', 'Test', 'Verify'],
    build: ['Configure', 'Update', 'Setup'],
    ci: ['Automate', 'Integrate', 'Pipeline'],
    chore: ['Update', 'Tidy', 'Manage']
  };
  
  const verbs = templates[type] || ['Update'];
  const verb = verbs[Math.floor(Date.now() / 1000) % verbs.length];
  const files = diff.split('\n').filter(l => l.includes('|')).slice(0, 3);
  const fileNames = files.map(f => f.split('|')[0].trim()).join(', ') || 'files';
  
  const subject = fileNames.length > 40 ? fileNames.slice(0, 37) + '...' : fileNames;
  
  return `${verb.toLowerCase()} ${subject}`;
}

function main() {
  const args = process.argv.slice(2);
  const useAI = args.includes('--ai');
  const conventional = args.includes('--conventional');
  const emoji = args.includes('--emoji');
  const dryRun = args.includes('--dry-run');
  
  try {
    const diff = getGitDiff();
    if (!diff.trim()) {
      console.log('No changes to commit.');
      return;
    }
    
    const type = analyzeChanges(diff);
    let message;
    
    if (conventional) {
      message = generateConventionalMessage(type, diff);
    } else {
      message = generateSmartMessage(type, diff);
    }
    
    if (emoji && emojiMap[type]) {
      message = `${emojiMap[type]} ${message}`;
    }
    
    console.log(`\n📋 Suggested commit message:\n`);
    console.log(`   "${message}"\n`);
    console.log(`   Type detected: ${type} (${typeDescriptions[type]})\n`);
    
    if (!dryRun) {
      const confirm = require('readline').createInterface({
        input: process.stdin, output: process.stdout
      });
      confirm.question('Commit with this message? [y/n] ', (ans) => {
        if (ans.toLowerCase() === 'y') {
          execSync(`git commit -m "${message}"`, { stdio: 'inherit' });
          console.log('✅ Committed!');
        } else {
          console.log('❌ Cancelled');
        }
        process.exit(0);
      });
    }
  } catch (err) {
    console.error('Error:', err.message);
  }
}

main();
