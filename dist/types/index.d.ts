/**
 * Core TypeScript interfaces for the Dynamic Comparison Tool
 */
/**
 * Metrics for quantifying technology characteristics
 */
export interface TechnologyMetrics {
    complexity: number;
    performance: number;
    popularity: number;
    cost: number;
}
/**
 * Learning curve difficulty levels
 */
export type LearningCurve = 'easy' | 'medium' | 'hard';
/**
 * Technology maturity levels
 */
export type Maturity = 'new' | 'stable' | 'mature';
/**
 * Technology categories
 */
export type TechnologyCategory = 'api' | 'frontend' | 'cloud' | 'database' | 'language';
/**
 * Complete technology entry in the knowledge base
 */
export interface TechnologyEntry {
    name: string;
    aliases: string[];
    category: TechnologyCategory;
    description: string;
    pros: string[];
    cons: string[];
    bestFor: string[];
    metrics: TechnologyMetrics;
    learningCurve: LearningCurve;
    maturity: Maturity;
}
/**
 * Parsed query structure
 */
export interface ParsedQuery {
    subjects: string[];
    originalInput: string;
    queryType: 'comparison' | 'unknown';
}
/**
 * Individual technology comparison result
 */
export interface TechnologyComparison {
    technology: TechnologyEntry;
    strengths: string[];
    weaknesses: string[];
    recommendedFor: string[];
}
/**
 * Complete comparison result structure
 */
export interface ComparisonResult {
    query: ParsedQuery;
    comparisons: TechnologyComparison[];
    tradeOffs: string[];
    recommendations: string[];
    summary: string;
}
/**
 * Error types for graceful handling
 */
export interface ComparisonError {
    type: 'unknown_technology' | 'invalid_query' | 'insufficient_data';
    message: string;
    suggestions?: string[];
}
//# sourceMappingURL=index.d.ts.map