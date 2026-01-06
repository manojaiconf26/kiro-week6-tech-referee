#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLI = void 0;
const CLI_1 = require("./cli/CLI");
Object.defineProperty(exports, "CLI", { enumerable: true, get: function () { return CLI_1.CLI; } });
/**
 * Main entry point for the Dynamic Comparison Tool
 */
async function main() {
    const cli = new CLI_1.CLI();
    const args = process.argv.slice(2);
    try {
        await cli.run(args);
    }
    catch (error) {
        console.error('Error:', error instanceof Error ? error.message : 'Unknown error');
        process.exit(1);
    }
}
// Run the application if this file is executed directly
if (require.main === module) {
    main();
}
__exportStar(require("./types"), exports);
__exportStar(require("./parser/QueryParser"), exports);
__exportStar(require("./knowledge/KnowledgeBase"), exports);
__exportStar(require("./comparison/ComparisonEngine"), exports);
__exportStar(require("./output/OutputFormatter"), exports);
//# sourceMappingURL=index.js.map