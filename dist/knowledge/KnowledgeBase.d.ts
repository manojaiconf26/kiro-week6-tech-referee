import { TechnologyEntry, TechnologyCategory } from '../types';
/**
 * KnowledgeBase class for storing and retrieving technology information
 * Organized by categories with alias resolution and lookup capabilities
 */
export declare class KnowledgeBase {
    private technologies;
    private aliases;
    /**
     * Add a technology entry to the knowledge base
     * @param entry - Technology entry to add
     */
    addTechnology(entry: TechnologyEntry): void;
    /**
     * Look up a technology by name or alias
     * @param name - Technology name or alias
     * @returns Technology entry if found, undefined otherwise
     */
    getTechnology(name: string): TechnologyEntry | undefined;
    /**
     * Get all technologies in a specific category
     * @param category - Technology category
     * @returns Array of technology entries
     */
    getTechnologiesByCategory(category: TechnologyCategory): TechnologyEntry[];
}
//# sourceMappingURL=KnowledgeBase.d.ts.map