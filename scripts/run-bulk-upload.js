#!/usr/bin/env node

// Simple runner script for the bulk upload
// This script can be run directly with: node scripts/run-bulk-upload.js

import { exec } from 'child_process';
import { resolve } from 'path';
import { existsSync } from 'fs';
import { promisify } from 'util';

const execAsync = promisify(exec);

console.log('🚀 Starting bulk upload process...\n');

// Check if template file exists
const templatePath = resolve(process.cwd(), 'inventory-data-template.txt');

if (!existsSync(templatePath)) {
  console.error('❌ inventory-data-template.txt not found!');
  console.error('Please make sure the template file exists in the root directory.');
  process.exit(1);
}

console.log('✓ Found template file');
console.log('✓ Starting bulk upload...\n');

try {
  // Run the TypeScript bulk upload script
  const { stdout, stderr } = await execAsync('npx tsx scripts/bulk-upload.ts');
  
  if (stderr) {
    console.error('⚠️  Warnings:', stderr);
  }
  
  console.log(stdout);
} catch (error) {
  console.error('❌ Error running bulk upload:', error.message);
  process.exit(1);
}
