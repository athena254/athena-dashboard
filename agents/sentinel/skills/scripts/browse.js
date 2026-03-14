#!/usr/bin/env node
// Sentinel Browser Tool
const { chromium } = require('playwright');

const url = process.argv[2] || 'https://worldmonitor.app';

(async () => {
  try {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto(url, { timeout: 20000, waitUntil: 'networkidle' });
    
    const title = await page.title();
    const content = await page.evaluate(() => document.body.innerText.substring(0, 3000));
    
    console.log('=== PAGE ===');
    console.log('Title:', title);
    console.log('Content:', content);
    
    await browser.close();
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
})();
