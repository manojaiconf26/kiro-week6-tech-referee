import { ComparisonResult, ComparisonError } from '../types';
/**
 * OutputFormatter class for presenting comparison results in user-friendly format
 * Handles structured output with visual elements and clear sections
 */
export declare class OutputFormatter {
    /**
     * Format a comparison result for console display
     * @param result - Comparison result to format
     * @returns Formatted string for display
     */
    formatComparison(result: ComparisonResult): string;
    /**
     * Format an error message for user display
     * @param error - Comparison error to format
     * @returns Formatted error message
     */
    formatError(error: ComparisonError): string;
    /**
     * Create a formatted table for comparison matrix
     * @param data - Data to display in table format
     * @returns Formatted table string
     */
    private createTable;
}
//# sourceMappingURL=OutputFormatter.d.ts.map