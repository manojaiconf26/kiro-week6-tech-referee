"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KnowledgeBase = void 0;
/**
 * KnowledgeBase class for storing and retrieving technology information
 * Organized by categories with alias resolution and lookup capabilities
 */
class KnowledgeBase {
    constructor() {
        this.technologies = new Map();
        this.aliases = new Map();
    }
    /**
     * Add a technology entry to the knowledge base
     * @param entry - Technology entry to add
     */
    addTechnology(entry) {
        // Implementation will be added in subsequent tasks
    }
    /**
     * Look up a technology by name or alias
     * @param name - Technology name or alias
     * @returns Technology entry if found, undefined otherwise
     */
    getTechnology(name) {
        // Implementation will be added in subsequent tasks
        return undefined;
    }
    /**
     * Get all technologies in a specific category
     * @param category - Technology category
     * @returns Array of technology entries
     */
    getTechnologiesByCategory(category) {
        // Implementation will be added in subsequent tasks
        return [];
    }
}
exports.KnowledgeBase = KnowledgeBase;
//# sourceMappingURL=KnowledgeBase.js.map