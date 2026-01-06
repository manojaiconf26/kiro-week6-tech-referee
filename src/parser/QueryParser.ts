import { ParsedQuery } from '../types';
import { KnowledgeBase } from '../knowledge/KnowledgeBase';

/**
 * QueryParser class for extracting comparison subjects from natural language input
 * Handles various input formats and normalizes technology names
 */
export class QueryParser {
  private knowledgeBase: KnowledgeBase;

  constructor(knowledgeBase: KnowledgeBase) {
    this.knowledgeBase = knowledgeBase;
  }

  /**
   * Parse a natural language query into structured comparison request
   * @param input - Raw user input string
   * @returns ParsedQuery object with extracted subjects
   */
  parseQuery(input: string): ParsedQuery {
    if (!input || input.trim().length === 0) {
      return {
        subjects: [],
        originalInput: input,
        queryType: 'unknown'
      };
    }

    const cleanInput = input.trim();
    const subjects = this.extractSubjects(cleanInput);
    const normalizedSubjects = this.normalizeSubjects(subjects);
    
    return {
      subjects: normalizedSubjects,
      originalInput: input,
      queryType: normalizedSubjects.length >= 2 ? 'comparison' : 'unknown'
    };
  }

  /**
   * Parse query with detailed error information for unknown technologies
   * @param input - Raw user input string
   * @returns ParsedQuery with error details
   */
  parseQueryWithErrors(input: string): { query: ParsedQuery; unknownTechnologies: string[]; suggestions: Map<string, string[]> } {
    if (!input || input.trim().length === 0) {
      return {
        query: {
          subjects: [],
          originalInput: input,
          queryType: 'unknown'
        },
        unknownTechnologies: [],
        suggestions: new Map()
      };
    }

    const cleanInput = input.trim();
    const subjects = this.extractSubjects(cleanInput);
    const normalizedSubjects: string[] = [];
    const unknownTechnologies: string[] = [];
    const suggestions = new Map<string, string[]>();

    for (const subject of subjects) {
      const normalized = this.normalizeSubject(subject);
      if (normalized && this.knowledgeBase.hasTechnology(normalized)) {
        normalizedSubjects.push(normalized);
      } else {
        unknownTechnologies.push(subject);
        const similarTechs = this.getSimilarTechnologies(subject, 3);
        if (similarTechs.length > 0) {
          suggestions.set(subject, similarTechs);
        }
      }
    }
    
    return {
      query: {
        subjects: normalizedSubjects,
        originalInput: input,
        queryType: normalizedSubjects.length >= 2 ? 'comparison' : 'unknown'
      },
      unknownTechnologies,
      suggestions
    };
  }

  /**
   * Extract comparison subjects from input using pattern matching
   * @param input - Clean input string
   * @returns Array of extracted subject strings
   */
  private extractSubjects(input: string): string[] {
    // Pattern 1: "Compare X vs Y" or "Compare X vs Y vs Z"
    const compareVsPattern = /^compare\s+(.+)$/i;
    let match = input.match(compareVsPattern);
    if (match) {
      const subjects = match[1];
      if (subjects.includes(' vs ')) {
        return this.splitVsFormat(subjects);
      }
      // Handle "Compare X and Y" format
      if (subjects.includes(' and ')) {
        return this.splitAndFormat(subjects);
      }
      // Handle "Compare X, Y, Z" format
      if (subjects.includes(',')) {
        return this.splitCommaFormat(subjects);
      }
    }

    // Pattern 2: "X vs Y" or "X vs Y vs Z" (without "compare" prefix)
    if (input.includes(' vs ')) {
      return this.splitVsFormat(input);
    }

    // Pattern 3: "X or Y" format
    if (input.includes(' or ')) {
      return this.splitOrFormat(input);
    }

    // Pattern 4: "X and Y" format
    if (input.includes(' and ')) {
      return this.splitAndFormat(input);
    }

    // Pattern 5: "X, Y, Z" comma-separated format
    if (input.includes(',')) {
      return this.splitCommaFormat(input);
    }

    // Pattern 6: "X Y comparison" format
    const comparisonPattern = /^(.+?)\s+comparison$/i;
    match = input.match(comparisonPattern);
    if (match) {
      return this.splitSpaceFormat(match[1]);
    }

    // Pattern 7: Space-separated format (fallback)
    // Only if we have 2-4 words that could be technologies
    const words = input.split(/\s+/).filter(word => word.length > 1);
    if (words.length >= 2 && words.length <= 4) {
      return this.splitSpaceFormat(input);
    }

    return [];
  }

  /**
   * Split "vs" format input into subjects
   * @param input - Input with "vs" separators
   * @returns Array of subjects
   */
  private splitVsFormat(input: string): string[] {
    return input.split(/\s+vs\s+/i)
      .map(subject => subject.trim())
      .filter(subject => subject.length > 0);
  }

  /**
   * Split "or" format input into subjects
   * @param input - Input with "or" separators
   * @returns Array of subjects
   */
  private splitOrFormat(input: string): string[] {
    return input.split(/\s+or\s+/i)
      .map(subject => subject.trim())
      .filter(subject => subject.length > 0);
  }

  /**
   * Split "and" format input into subjects
   * @param input - Input with "and" separators
   * @returns Array of subjects
   */
  private splitAndFormat(input: string): string[] {
    return input.split(/\s+and\s+/i)
      .map(subject => subject.trim())
      .filter(subject => subject.length > 0);
  }

  /**
   * Split comma-separated format into subjects
   * @param input - Input with comma separators
   * @returns Array of subjects
   */
  private splitCommaFormat(input: string): string[] {
    return input.split(',')
      .map(subject => subject.trim())
      .filter(subject => subject.length > 0);
  }

  /**
   * Split space-separated format into subjects
   * @param input - Space-separated input
   * @returns Array of subjects
   */
  private splitSpaceFormat(input: string): string[] {
    const words = input.split(/\s+/).filter(word => word.length > 1);
    
    // Try to group words intelligently
    // For now, assume each word is a separate technology
    // This could be enhanced with more sophisticated grouping logic
    return words;
  }

  /**
   * Normalize subjects using knowledge base aliases and fuzzy matching
   * @param subjects - Raw extracted subjects
   * @returns Array of normalized subject names
   */
  private normalizeSubjects(subjects: string[]): string[] {
    return subjects.map(subject => this.normalizeSubject(subject))
      .filter(subject => subject !== null) as string[];
  }

  /**
   * Normalize a single subject name
   * @param subject - Raw subject name
   * @returns Normalized name or null if not found
   */
  private normalizeSubject(subject: string): string | null {
    // First try exact match (case insensitive)
    const technology = this.knowledgeBase.getTechnology(subject);
    if (technology) {
      return technology.name;
    }

    // Try common normalizations
    const normalizations = [
      subject.toLowerCase(),
      subject.toUpperCase(),
      this.capitalizeFirst(subject),
      subject.replace(/\s+/g, ''),  // Remove spaces
      subject.replace(/[-_]/g, ' '), // Replace dashes/underscores with spaces
      subject.replace(/\s+/g, '-'),  // Replace spaces with dashes
      subject.replace(/\s+/g, ''),   // Remove all spaces
      subject.replace(/api$/i, ''),  // Remove "API" suffix
      subject.replace(/^api\s+/i, ''), // Remove "API" prefix
      subject + ' api',              // Add "API" suffix
      'api ' + subject,              // Add "API" prefix
    ];

    for (const normalized of normalizations) {
      const tech = this.knowledgeBase.getTechnology(normalized);
      if (tech) {
        return tech.name;
      }
    }

    // Try fuzzy matching with higher threshold
    const similarTechs = this.knowledgeBase.findSimilarNames(subject, 1);
    if (similarTechs.length > 0) {
      // Check if the similarity is high enough (exact substring match)
      const similar = similarTechs[0];
      const normalizedSubject = subject.toLowerCase().replace(/[^a-z0-9]/g, '');
      const normalizedSimilar = similar.toLowerCase().replace(/[^a-z0-9]/g, '');
      
      if (normalizedSubject.includes(normalizedSimilar) || normalizedSimilar.includes(normalizedSubject)) {
        const tech = this.knowledgeBase.getTechnology(similar);
        if (tech) {
          return tech.name;
        }
      }
    }

    // If no match found, return null to indicate unknown technology
    return null;
  }

  /**
   * Capitalize first letter of a string
   * @param str - Input string
   * @returns String with first letter capitalized
   */
  private capitalizeFirst(str: string): string {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  /**
   * Get fuzzy matches for a subject (for error handling)
   * @param subject - Subject to find matches for
   * @param maxSuggestions - Maximum number of suggestions
   * @returns Array of similar technology names
   */
  getSimilarTechnologies(subject: string, maxSuggestions: number = 3): string[] {
    return this.knowledgeBase.findSimilarNames(subject, maxSuggestions);
  }

  /**
   * Check if a subject exists in the knowledge base
   * @param subject - Subject to check
   * @returns True if subject exists
   */
  isKnownTechnology(subject: string): boolean {
    return this.knowledgeBase.hasTechnology(subject);
  }

  /**
   * Generate helpful error message for unknown technologies
   * @param unknownTechnologies - Array of unknown technology names
   * @param suggestions - Map of unknown tech to suggestions
   * @returns Formatted error message
   */
  generateErrorMessage(unknownTechnologies: string[], suggestions: Map<string, string[]>): string {
    if (unknownTechnologies.length === 0) {
      return '';
    }

    let message = `Unknown ${unknownTechnologies.length === 1 ? 'technology' : 'technologies'}: ${unknownTechnologies.join(', ')}\n`;
    
    for (const unknown of unknownTechnologies) {
      const techSuggestions = suggestions.get(unknown);
      if (techSuggestions && techSuggestions.length > 0) {
        message += `\nDid you mean "${unknown}"? Try: ${techSuggestions.join(', ')}`;
      }
    }

    message += '\n\nSupported technologies include:';
    const allNames = this.knowledgeBase.getAllNames();
    const sampleTechs = allNames.slice(0, 10); // Show first 10 as examples
    message += `\n${sampleTechs.join(', ')}`;
    
    if (allNames.length > 10) {
      message += ` and ${allNames.length - 10} more...`;
    }

    return message;
  }

  /**
   * Validate that a query has enough subjects for comparison
   * @param subjects - Array of subjects
   * @returns Validation result with error message if invalid
   */
  validateQuery(subjects: string[]): { isValid: boolean; errorMessage?: string } {
    if (subjects.length === 0) {
      return {
        isValid: false,
        errorMessage: 'No technologies found in query. Please specify at least 2 technologies to compare.'
      };
    }

    if (subjects.length === 1) {
      return {
        isValid: false,
        errorMessage: `Only found "${subjects[0]}". Please specify at least 2 technologies to compare.`
      };
    }

    if (subjects.length > 5) {
      return {
        isValid: false,
        errorMessage: `Too many technologies specified (${subjects.length}). Please limit to 5 or fewer for better comparison quality.`
      };
    }

    return { isValid: true };
  }
}