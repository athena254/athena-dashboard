#!/usr/bin/env node

/**
 * Freelance Invoice & Cash Flow Tracker
 * A CLI tool for freelancers to track invoices, predict cash flow, and identify payment patterns.
 */

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(process.env.HOME || process.env.USERPROFILE, '.freelance-tracker');
const INVOICES_FILE = path.join(DATA_DIR, 'invoices.json');
const CLIENTS_FILE = path.join(DATA_DIR, 'clients.json');

// Ensure data directory exists
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// Load data
function loadInvoices() {
  ensureDataDir();
  if (!fs.existsSync(INVOICES_FILE)) {
    return [];
  }
  return JSON.parse(fs.readFileSync(INVOICES_FILE, 'utf8'));
}

// Save data
function saveInvoices(invoices) {
  ensureDataDir();
  fs.writeFileSync(INVOICES_FILE, JSON.stringify(invoices, null, 2));
}

// Load clients
function loadClients() {
  ensureDataDir();
  if (!fs.existsSync(CLIENTS_FILE)) {
    return {};
  }
  return JSON.parse(fs.readFileSync(CLIENTS_FILE, 'utf8'));
}

// Save clients
function saveClients(clients) {
  ensureDataDir();
  fs.writeFileSync(CLIENTS_FILE, JSON.stringify(clients, null, 2));
}

// Generate invoice ID
function generateId() {
  const invoices = loadInvoices();
  const num = invoices.length + 1;
  return `INV-${String(num).padStart(4, '0')}`;
}

// Calculate days overdue
function daysOverdue(dueDate, paidDate = null) {
  const due = new Date(dueDate);
  const check = paidDate ? new Date(paidDate) : new Date();
  const diff = check - due;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// Calculate "true cost" of late payment
function calculateLateCost(amount, daysLate, annualRate = 0.08) {
  const dailyRate = annualRate / 365;
  const interest = amount * dailyRate * daysLate;
  const opportunityCost = amount * 0.05 * (daysLate / 365); // Assume 5% alternative investment
  return {
    interest,
    opportunityCost,
    total: interest + opportunityCost
  };
}

// Get client reliability score
function getClientReliability(clientName) {
  const invoices = loadInvoices().filter(i => i.client === clientName && i.status === 'paid');
  if (invoices.length === 0) return null;
  
  const paidOnTime = invoices.filter(i => daysOverdue(i.dueDate, i.paidDate) <= 0).length;
  const avgDaysLate = invoices.reduce((sum, i) => sum + Math.max(0, daysOverdue(i.dueDate, i.paidDate)), 0) / invoices.length;
  
  const score = Math.round((paidOnTime / invoices.length) * 100 - (avgDaysLate * 2));
  return Math.max(0, Math.min(100, score));
}

// Commands
const commands = {
  // Invoice commands
  invoice: {
    add: (args) => {
      const { client, amount, due, project } = args;
      if (!client || !amount || !due) {
        console.log('Usage: tracker.js invoice add --client "Name" --amount 2500 --due 2024-02-15 --project "Project Name"');
        return;
      }
      
      const invoices = loadInvoices();
      const invoice = {
        id: generateId(),
        client,
        amount: parseFloat(amount),
        dueDate: due,
        project: project || '',
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      
      invoices.push(invoice);
      saveInvoices(invoices);
      
      // Update client data
      const clients = loadClients();
      if (!clients[client]) clients[client] = { totalInvoiced: 0, totalPaid: 0, invoices: [] };
      clients[client].invoices.push(invoice.id);
      saveClients(clients);
      
      console.log(`✅ Invoice ${invoice.id} created for ${client}: $${amount} (due: ${due})`);
    },
    
    list: (args) => {
      const invoices = loadInvoices();
      const status = args.status;
      
      let filtered = invoices;
      if (status) filtered = invoices.filter(i => i.status === status);
      
      if (filtered.length === 0) {
        console.log('No invoices found.');
        return;
      }
      
      console.log('\n📋 INVOICES\n' + '='.repeat(80));
      filtered.forEach(inv => {
        const late = inv.status === 'pending' ? daysOverdue(inv.dueDate) : 0;
        const statusIcon = inv.status === 'paid' ? '✅' : (late > 0 ? '⚠️' : '⏳');
        console.log(`${statusIcon} ${inv.id} | ${inv.client} | $${inv.amount} | Due: ${inv.dueDate} | ${inv.status}${late > 0 ? ` (${late} days overdue!)` : ''}`);
      });
      console.log('='.repeat(80));
    },
    
    pay: (args) => {
      const { id, date } = args;
      if (!id) {
        console.log('Usage: tracker.js invoice pay INV-0001 --date 2024-02-20');
        return;
      }
      
      const invoices = loadInvoices();
      const invoice = invoices.find(i => i.id === id);
      
      if (!invoice) {
        console.log(`❌ Invoice ${id} not found`);
        return;
      }
      
      invoice.status = 'paid';
      invoice.paidDate = date || new Date().toISOString().split('T')[0];
      
      // Update client stats
      const clients = loadClients();
      if (clients[invoice.client]) {
        clients[invoice.client].totalPaid += invoice.amount;
      }
      saveClients(clients);
      saveInvoices(invoices);
      
      const late = daysOverdue(invoice.dueDate, invoice.paidDate);
      if (late > 0) {
        const cost = calculateLateCost(invoice.amount, late);
        console.log(`✅ Invoice ${id} marked as paid (${late} days late)`);
        console.log(`   💸 True cost of late payment: $${cost.total.toFixed(2)} (interest: $${cost.interest.toFixed(2)}, opportunity: $${cost.opportunityCost.toFixed(2)})`);
      } else {
        console.log(`✅ Invoice ${id} marked as paid (on time!)`);
      }
    },
    
    delete: (args) => {
      const { id } = args;
      if (!id) {
        console.log('Usage: tracker.js invoice delete INV-0001');
        return;
      }
      
      const invoices = loadInvoices();
      const index = invoices.findIndex(i => i.id === id);
      
      if (index === -1) {
        console.log(`❌ Invoice ${id} not found`);
        return;
      }
      
      invoices.splice(index, 1);
      saveInvoices(invoices);
      console.log(`🗑️ Invoice ${id} deleted`);
    }
  },
  
  // Overdue invoices
  overdue: (args) => {
    const invoices = loadInvoices().filter(i => i.status === 'pending');
    const overdue = invoices.filter(i => daysOverdue(i.dueDate) > 0);
    
    if (overdue.length === 0) {
      console.log('✅ No overdue invoices!');
      return;
    }
    
    console.log('\n⚠️  OVERDUE INVOICES\n' + '='.repeat(80));
    let totalOverdue = 0;
    
    overdue.forEach(inv => {
      const late = daysOverdue(inv.dueDate);
      const cost = calculateLateCost(inv.amount, late);
      totalOverdue += inv.amount;
      
      console.log(`${inv.id} | ${inv.client} | $${inv.amount}`);
      console.log(`   Due: ${inv.dueDate} | ${late} days overdue`);
      console.log(`   💸 Late cost so far: $${cost.total.toFixed(2)}`);
      console.log('-'.repeat(40));
    });
    
    console.log(`\nTotal overdue: $${totalOverdue.toFixed(2)}`);
    console.log('='.repeat(80));
  },
  
  // Cash flow forecast
  forecast: (args) => {
    const months = parseInt(args.months) || 3;
    const invoices = loadInvoices();
    const today = new Date();
    
    // Predict expected payments based on client history
    const clients = loadClients();
    const clientReliability = {};
    
    Object.keys(clients).forEach(client => {
      clientReliability[client] = getClientReliability(client);
    });
    
    console.log(`\n💰 CASH FLOW FORECAST (Next ${months} months)\n` + '='.repeat(80));
    
    let totalExpected = 0;
    let byMonth = {};
    
    for (let i = 0; i < months; i++) {
      const month = new Date(today.getFullYear(), today.getMonth() + i, 1);
      const monthKey = month.toISOString().slice(0, 7);
      byMonth[monthKey] = { pending: 0, expected: 0 };
    }
    
    // Pending invoices
    invoices.filter(i => i.status === 'pending').forEach(inv => {
      const dueMonth = inv.dueDate.slice(0, 7);
      if (byMonth[dueMonth]) {
        byMonth[dueMonth].pending += inv.amount;
        totalExpected += inv.amount;
      }
    });
    
    // Print forecast
    Object.entries(byMonth).forEach(([month, data]) => {
      if (data.pending > 0) {
        const monthName = new Date(month + '-01').toLocaleString('default', { month: 'long', year: 'numeric' });
        console.log(`${monthName}: $${data.pending.toFixed(2)} expected`);
      }
    });
    
    console.log(`\nTotal expected: $${totalExpected.toFixed(2)}`);
    console.log('='.repeat(80));
  },
  
  // Client reliability
  clients: (args) => {
    const invoices = loadInvoices();
    const clients = {};
    
    invoices.forEach(inv => {
      if (!clients[inv.client]) {
        clients[inv.client] = { total: 0, paid: 0, pending: 0, late: 0 };
      }
      clients[inv.client].total += inv.amount;
      if (inv.status === 'paid') {
        clients[inv.client].paid += inv.amount;
        if (inv.paidDate && daysOverdue(inv.dueDate, inv.paidDate) > 0) {
          clients[inv.client].late += 1;
        }
      } else {
        clients[inv.client].pending += inv.amount;
      }
    });
    
    console.log('\n👥 CLIENT SUMMARY\n' + '='.repeat(80));
    
    Object.entries(clients).forEach(([name, data]) => {
      const reliability = getClientReliability(name);
      const score = reliability !== null ? reliability : 'N/A';
      const lateCount = data.late;
      
      console.log(`${name}`);
      console.log(`   💰 Total: $${data.total} | Paid: $${data.paid} | Pending: $${data.pending}`);
      console.log(`   📊 Reliability Score: ${score}${lateCount > 0 ? ` (${lateCount} late payments)` : ''}`);
      console.log('-'.repeat(40));
    });
    
    console.log('='.repeat(80));
  },
  
  // Stats summary
  stats: (args) => {
    const invoices = loadInvoices();
    const total = invoices.reduce((sum, i) => sum + i.amount, 0);
    const paid = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0);
    const pending = invoices.filter(i => i.status === 'pending').reduce((sum, i) => sum + i.amount, 0);
    const overdue = invoices.filter(i => i.status === 'pending' && daysOverdue(i.dueDate) > 0).reduce((sum, i) => sum + i.amount, 0);
    
    console.log('\n📊 OVERALL STATS\n' + '='.repeat(80));
    console.log(`Total Invoiced: $${total.toFixed(2)}`);
    console.log(`Paid:           $${paid.toFixed(2)}`);
    console.log(`Pending:        $${pending.toFixed(2)}`);
    console.log(`Overdue:        $${overdue.toFixed(2)}`);
    console.log(`Invoices:       ${invoices.length}`);
    console.log('='.repeat(80));
  },
  
  // Demo data
  demo: (args) => {
    const demoInvoices = [
      { id: 'INV-0001', client: 'TechCorp Inc', amount: 3500, dueDate: '2024-01-15', project: 'Website Redesign', status: 'paid', paidDate: '2024-01-20' },
      { id: 'INV-0002', client: 'TechCorp Inc', amount: 2800, dueDate: '2024-02-01', project: 'API Integration', status: 'paid', paidDate: '2024-02-01' },
      { id: 'INV-0003', client: 'StartupXYZ', amount: 5000, dueDate: '2024-01-20', project: 'Mobile App', status: 'paid', paidDate: '2024-02-10' },
      { id: 'INV-0004', client: 'StartupXYZ', amount: 1500, dueDate: '2024-02-15', project: 'Consulting', status: 'pending' },
      { id: 'INV-0005', client: 'BigRetail', amount: 8200, dueDate: '2024-02-10', project: 'E-commerce', status: 'pending' },
      { id: 'INV-0006', client: 'BigRetail', amount: 4200, dueDate: '2024-01-25', project: 'SEO', status: 'paid', paidDate: '2024-01-25' },
      { id: 'INV-0007', client: 'SmallBiz LLC', amount: 800, dueDate: '2024-01-05', project: 'Logo Design', status: 'paid', paidDate: '2024-01-30' },
      { id: 'INV-0008', client: 'SmallBiz LLC', amount: 1200, dueDate: '2024-02-20', project: 'Brochure', status: 'pending' },
    ];
    
    saveInvoices(demoInvoices);
    
    const clients = {
      'TechCorp Inc': { totalInvoiced: 6300, totalPaid: 6300, invoices: ['INV-0001', 'INV-0002'] },
      'StartupXYZ': { totalInvoiced: 6500, totalPaid: 5000, invoices: ['INV-0003', 'INV-0004'] },
      'BigRetail': { totalInvoiced: 12400, totalPaid: 4200, invoices: ['INV-0005', 'INV-0006'] },
      'SmallBiz LLC': { totalInvoiced: 2000, totalPaid: 800, invoices: ['INV-0007', 'INV-0008'] }
    };
    saveClients(clients);
    
    console.log('✅ Demo data loaded! Try these commands:');
    console.log('  node tracker.js invoice list');
    console.log('  node tracker.js overdue');
    console.log('  node tracker.js clients');
    console.log('  node tracker.js forecast');
    console.log('  node tracker.js stats');
  }
};

// Parse command line args
function parseArgs() {
  const args = process.argv.slice(2);
  const result = { command: [], options: {} };
  
  let i = 0;
  while (i < args.length) {
    if (args[i].startsWith('--')) {
      const key = args[i].slice(2);
      const value = args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true;
      result.options[key] = value;
      if (value !== true) i++;
    } else {
      result.command.push(args[i]);
    }
    i++;
  }
  
  return result;
}

// Main
function main() {
  const { command, options } = parseArgs();
  
  if (command.length === 0) {
    console.log(`
🎯 Freelance Invoice & Cash Flow Tracker
==========================================
Usage: node tracker.js <command> [options]

Commands:
  invoice add --client "Name" --amount 2500 --due YYYY-MM-DD --project "Project"
  invoice list [--status pending|paid]
  invoice pay <id> [--date YYYY-MM-DD]
  invoice delete <id>
  overdue
  forecast [--months 3]
  clients
  stats
  demo

Examples:
  node tracker.js invoice add --client "Acme" --amount 5000 --due 2024-03-15 --project "Website"
  node tracker.js invoice list
  node tracker.js invoice pay INV-0001
  node tracker.js overdue
  node tracker.js forecast --months 6
  node tracker.js demo
`);
    return;
  }
  
  const cmd = command[0];
  const subcmd = command[1];
  
  if (commands[cmd] && commands[cmd][subcmd]) {
    commands[cmd][subcmd](options);
  } else if (commands[cmd]) {
    if (typeof commands[cmd] === 'function') {
      commands[cmd](options);
    } else {
      console.log(`Unknown subcommand. Try: ${Object.keys(commands[cmd]).join(', ')}`);
    }
  } else {
    console.log(`Unknown command: ${cmd}`);
  }
}

main();
