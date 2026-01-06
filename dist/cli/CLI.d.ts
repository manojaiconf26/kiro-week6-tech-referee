/**
 * CLI class for handling command-line interface and user interaction
 * Integrates all components and manages the application flow
 */
export declare class CLI {
    private parser;
    private knowledgeBase;
    private comparisonEngine;
    private formatter;
    constructor();
    /**
     * Run the CLI application
     * @param args - Command line arguments
     */
    run(args: string[]): Promise<void>;
    /**
     * Process a comparison query
     * @param query - User input query
     * @returns Formatted comparison result
     */
    private processQuery;
    /**
     * Display help information
     */
    private showHelp;
}
//# sourceMappingURL=CLI.d.ts.map