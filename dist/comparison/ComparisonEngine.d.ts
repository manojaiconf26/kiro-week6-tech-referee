import { TechnologyEntry, ComparisonResult, ParsedQuery } from '../types';
/**
 * ComparisonEngine class for generating structured comparisons between technologies
 * Handles multi-dimensional analysis and recommendation generation
 */
export declare class ComparisonEngine {
    /**
     * Generate a comprehensive comparison between technologies
     * @param query - Parsed query with subjects to compare
     * @param technologies - Array of technology entries to compare
     * @returns Complete comparison result
     */
    generateComparison(query: ParsedQuery, technologies: TechnologyEntry[]): ComparisonResult;
    /**
     * Calculate similarity score between two technologies
     * @param tech1 - First technology
     * @param tech2 - Second technology
     * @returns Similarity score (0-1)
     */
    private calculateSimilarity;
}
//# sourceMappingURL=ComparisonEngine.d.ts.map