#!/usr/bin/env node

import { CLI } from './cli/CLI';

/**
 * Main entry point for the Dynamic Comparison Tool
 */
async function main(): Promise<void> {
  const cli = new CLI();
  const args = process.argv.slice(2);
  
  try {
    await cli.run(args);
  } catch (error) {
    console.error('Error:', error instanceof Error ? error.message : 'Unknown error');
    process.exit(1);
  }
}

// Run the application if this file is executed directly
if (require.main === module) {
  main();
}

export { CLI };
export * from './types';
export * from './parser/QueryParser';
export * from './knowledge/KnowledgeBase';
export * from './comparison/ComparisonEngine';
export * from './output/OutputFormatter';