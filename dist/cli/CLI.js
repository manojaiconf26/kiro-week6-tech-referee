"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLI = void 0;
const QueryParser_1 = require("../parser/QueryParser");
const KnowledgeBase_1 = require("../knowledge/KnowledgeBase");
const ComparisonEngine_1 = require("../comparison/ComparisonEngine");
const OutputFormatter_1 = require("../output/OutputFormatter");
/**
 * CLI class for handling command-line interface and user interaction
 * Integrates all components and manages the application flow
 */
class CLI {
    constructor() {
        this.parser = new QueryParser_1.QueryParser();
        this.knowledgeBase = new KnowledgeBase_1.KnowledgeBase();
        this.comparisonEngine = new ComparisonEngine_1.ComparisonEngine();
        this.formatter = new OutputFormatter_1.OutputFormatter();
    }
    /**
     * Run the CLI application
     * @param args - Command line arguments
     */
    async run(args) {
        // Implementation will be added in subsequent tasks
    }
    /**
     * Process a comparison query
     * @param query - User input query
     * @returns Formatted comparison result
     */
    async processQuery(query) {
        // Implementation will be added in subsequent tasks
        return '';
    }
    /**
     * Display help information
     */
    showHelp() {
        // Implementation will be added in subsequent tasks
    }
}
exports.CLI = CLI;
//# sourceMappingURL=CLI.js.map