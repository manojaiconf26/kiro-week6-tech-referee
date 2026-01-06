import { QueryParser } from '../parser/QueryParser';
import { KnowledgeBase } from '../knowledge/KnowledgeBase';
import { ComparisonEngine } from '../comparison/ComparisonEngine';
import { OutputFormatter } from '../output/OutputFormatter';
import { TechnologyEntry } from '../types';

/**
 * CLI class for handling command-line interface and user interaction
 * Integrates all components and manages the application flow
 */
export class CLI {
  private parser: QueryParser;
  private knowledgeBase: KnowledgeBase;
  private comparisonEngine: ComparisonEngine;
  private formatter: OutputFormatter;

  constructor() {
    this.knowledgeBase = new KnowledgeBase();
    this.knowledgeBase.loadAllTechnologies();
    this.parser = new QueryParser(this.knowledgeBase);
    this.comparisonEngine = new ComparisonEngine();
    this.formatter = new OutputFormatter();
  }

  /**
   * Run the CLI application
   * @param args - Command line arguments
   */
  async run(args: string[]): Promise<void> {
    // Handle help flag
    if (args.includes('--help') || args.includes('-h')) {
      this.showHelp();
      return;
    }

    // Handle version flag
    if (args.includes('--version') || args.includes('-v')) {
      console.log('Dynamic Comparison Tool v1.0.0');
      return;
    }

    // If arguments provided, treat as query
    if (args.length > 0) {
      const query = args.join(' ');
      const result = await this.processQuery(query);
      console.log(result);
      return;
    }

    // Interactive mode - prompt for query
    await this.runInteractiveMode();
  }

  /**
   * Run interactive mode with user prompts
   */
  private async runInteractiveMode(): Promise<void> {
    console.log('🔍 Dynamic Comparison Tool');
    console.log('Enter a comparison query (e.g., "Compare React vs Angular" or "REST vs GraphQL")');
    console.log('Type "help" for usage information or "exit" to quit.\n');

    // Simple readline implementation for Node.js
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    const askQuestion = (): Promise<string> => {
      return new Promise((resolve) => {
        rl.question('> ', (answer: string) => {
          resolve(answer.trim());
        });
      });
    };

    try {
      while (true) {
        const input = await askQuestion();
        
        if (input.toLowerCase() === 'exit' || input.toLowerCase() === 'quit') {
          console.log('Goodbye! 👋');
          break;
        }
        
        if (input.toLowerCase() === 'help') {
          this.showHelp();
          continue;
        }
        
        if (input.length === 0) {
          console.log('Please enter a comparison query or type "help" for usage information.\n');
          continue;
        }
        
        try {
          const result = await this.processQuery(input);
          console.log('\n' + result + '\n');
        } catch (error) {
          console.error('Error processing query:', error instanceof Error ? error.message : 'Unknown error');
          console.log('');
        }
      }
    } finally {
      rl.close();
    }
  }

  /**
   * Process a comparison query
   * @param query - User input query
   * @returns Formatted comparison result
   */
  private async processQuery(query: string): Promise<string> {
    try {
      // Parse the query with error handling
      const parseResult = this.parser.parseQueryWithErrors(query);
      const { query: parsedQuery, unknownTechnologies, suggestions } = parseResult;

      // Handle unknown technologies
      if (unknownTechnologies.length > 0) {
        const errorMessage = this.parser.generateErrorMessage(unknownTechnologies, suggestions);
        return this.formatter.formatError({
          type: 'unknown_technology',
          message: errorMessage,
          suggestions: Array.from(suggestions.values()).flat()
        });
      }

      // Validate query
      const validation = this.parser.validateQuery(parsedQuery.subjects);
      if (!validation.isValid) {
        return this.formatter.formatError({
          type: 'invalid_query',
          message: validation.errorMessage || 'Invalid query format'
        });
      }

      // Get technology entries
      const technologies = parsedQuery.subjects
        .map(subject => this.knowledgeBase.getTechnology(subject))
        .filter((tech): tech is TechnologyEntry => tech !== null);

      if (technologies.length === 0) {
        return this.formatter.formatError({
          type: 'insufficient_data',
          message: 'No valid technologies found for comparison'
        });
      }

      // Generate comparison
      const comparisonResult = this.comparisonEngine.generateComparison(parsedQuery, technologies);
      
      // Format and return result
      return this.formatter.formatComparison(comparisonResult);

    } catch (error) {
      return this.formatter.formatError({
        type: 'insufficient_data',
        message: `Error processing query: ${error instanceof Error ? error.message : 'Unknown error'}`
      });
    }
  }

  /**
   * Display help information
   */
  private showHelp(): void {
    console.log(`
🔍 Dynamic Comparison Tool - Help

USAGE:
  dynamic-comparison-tool [query]
  dynamic-comparison-tool [options]

EXAMPLES:
  dynamic-comparison-tool "Compare React vs Angular"
  dynamic-comparison-tool "REST vs GraphQL vs gRPC"
  dynamic-comparison-tool "AWS vs Google Cloud vs Azure"
  dynamic-comparison-tool "MySQL vs PostgreSQL"

SUPPORTED QUERY FORMATS:
  • "Compare X vs Y"
  • "X vs Y vs Z"
  • "X or Y"
  • "X and Y"
  • "X, Y, Z"
  • "X Y" (space-separated)

SUPPORTED TECHNOLOGIES:
  • APIs: REST, SOAP, GraphQL, gRPC
  • Frontend: React, Angular, Vue, Svelte
  • Cloud: AWS, Google Cloud, Azure
  • Databases: MySQL, PostgreSQL, MongoDB, Redis
  • And many more...

OPTIONS:
  -h, --help     Show this help message
  -v, --version  Show version information

INTERACTIVE MODE:
  Run without arguments to enter interactive mode where you can
  enter multiple queries and get immediate results.

For more information, visit: https://github.com/your-repo/dynamic-comparison-tool
`);
  }
}