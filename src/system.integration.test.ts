/**
 * System-wide integration tests
 * Tests the complete application workflow from input to output
 */
import { QueryParser } from './parser/QueryParser';
import { KnowledgeBase } from './knowledge/KnowledgeBase';
import { ComparisonEngine } from './comparison/ComparisonEngine';
import { OutputFormatter } from './output/OutputFormatter';
import { TechnologyEntry } from './types';

describe('System Integration Tests', () => {
  let knowledgeBase: KnowledgeBase;
  let parser: QueryParser;
  let comparisonEngine: ComparisonEngine;
  let formatter: OutputFormatter;

  beforeEach(() => {
    knowledgeBase = new KnowledgeBase();
    knowledgeBase.loadAllTechnologies();
    parser = new QueryParser(knowledgeBase);
    comparisonEngine = new ComparisonEngine();
    formatter = new OutputFormatter();
  });

  describe('Complete workflow tests', () => {
    it('should handle complete workflow for frontend frameworks', async () => {
      const input = 'Compare React vs Angular vs Vue';
      
      // Step 1: Parse query
      const parseResult = parser.parseQueryWithErrors(input);
      expect(parseResult.unknownTechnologies).toHaveLength(0);
      expect(parseResult.query.subjects).toEqual(['React', 'Angular', 'Vue.js']);
      
      // Step 2: Validate query
      const validation = parser.validateQuery(parseResult.query.subjects);
      expect(validation.isValid).toBe(true);
      
      // Step 3: Get technologies from knowledge base
      const technologies = parseResult.query.subjects
        .map(subject => knowledgeBase.getTechnology(subject))
        .filter((tech): tech is TechnologyEntry => tech !== null);
      expect(technologies).toHaveLength(3);
      
      // Step 4: Generate comparison
      const comparisonResult = comparisonEngine.generateComparison(parseResult.query, technologies);
      expect(comparisonResult.comparisons).toHaveLength(3);
      expect(comparisonResult.tradeOffs.length).toBeGreaterThan(0);
      expect(comparisonResult.recommendations.length).toBeGreaterThan(0);
      
      // Step 5: Format output
      const formattedOutput = formatter.formatComparison(comparisonResult);
      expect(formattedOutput).toContain('React');
      expect(formattedOutput).toContain('Angular');
      expect(formattedOutput).toContain('Vue.js');
      expect(formattedOutput).toContain('🔍 Comparison');
    });

    it('should handle complete workflow for cloud providers', async () => {
      const input = 'AWS vs Google Cloud vs Azure';
      
      const parseResult = parser.parseQueryWithErrors(input);
      expect(parseResult.unknownTechnologies).toHaveLength(0);
      
      const technologies = parseResult.query.subjects
        .map(subject => knowledgeBase.getTechnology(subject))
        .filter((tech): tech is TechnologyEntry => tech !== null);
      
      const comparisonResult = comparisonEngine.generateComparison(parseResult.query, technologies);
      const formattedOutput = formatter.formatComparison(comparisonResult);
      
      expect(formattedOutput).toContain('AWS');
      expect(formattedOutput).toContain('Google Cloud');
      expect(formattedOutput).toContain('Azure');
      expect(formattedOutput).toContain('📊 Comparison Matrix');
    });

    it('should handle complete workflow for API technologies', async () => {
      const input = 'REST vs GraphQL vs gRPC';
      
      const parseResult = parser.parseQueryWithErrors(input);
      expect(parseResult.unknownTechnologies).toHaveLength(0);
      
      const technologies = parseResult.query.subjects
        .map(subject => knowledgeBase.getTechnology(subject))
        .filter((tech): tech is TechnologyEntry => tech !== null);
      
      const comparisonResult = comparisonEngine.generateComparison(parseResult.query, technologies);
      const formattedOutput = formatter.formatComparison(comparisonResult);
      
      expect(formattedOutput).toContain('REST API');
      expect(formattedOutput).toContain('GraphQL');
      expect(formattedOutput).toContain('gRPC');
    });
  });

  describe('Error handling workflows', () => {
    it('should handle unknown technology workflow', async () => {
      const input = 'React vs UnknownFramework';
      
      const parseResult = parser.parseQueryWithErrors(input);
      expect(parseResult.unknownTechnologies).toEqual(['UnknownFramework']);
      expect(parseResult.query.subjects).toEqual(['React']);
      
      const errorMessage = parser.generateErrorMessage(
        parseResult.unknownTechnologies,
        parseResult.suggestions
      );
      
      const formattedError = formatter.formatError({
        type: 'unknown_technology',
        message: errorMessage,
        suggestions: Array.from(parseResult.suggestions.values()).flat()
      });
      
      expect(formattedError).toContain('Unknown technology');
      expect(formattedError).toContain('UnknownFramework');
    });

    it('should handle insufficient subjects workflow', async () => {
      const input = 'React';
      
      const parseResult = parser.parseQueryWithErrors(input);
      const validation = parser.validateQuery(parseResult.query.subjects);
      
      expect(validation.isValid).toBe(false);
      expect(validation.errorMessage).toContain('No technologies found');
      
      const formattedError = formatter.formatError({
        type: 'invalid_query',
        message: validation.errorMessage || 'Invalid query'
      });
      
      expect(formattedError).toContain('at least 2 technologies');
    });

    it('should handle empty query workflow', async () => {
      const input = '';
      
      const parseResult = parser.parseQueryWithErrors(input);
      expect(parseResult.query.subjects).toHaveLength(0);
      
      const validation = parser.validateQuery(parseResult.query.subjects);
      expect(validation.isValid).toBe(false);
      expect(validation.errorMessage).toContain('No technologies found');
    });
  });

  describe('Cross-component integration', () => {
    it('should maintain data consistency across all components', async () => {
      const input = 'MySQL vs PostgreSQL';
      
      // Parse and get technologies
      const parseResult = parser.parseQueryWithErrors(input);
      const technologies = parseResult.query.subjects
        .map(subject => knowledgeBase.getTechnology(subject))
        .filter((tech): tech is TechnologyEntry => tech !== null);
      
      // Verify knowledge base data integrity
      technologies.forEach(tech => {
        expect(tech.name).toBeTruthy();
        expect(tech.category).toBeTruthy();
        expect(tech.pros).toBeInstanceOf(Array);
        expect(tech.cons).toBeInstanceOf(Array);
        expect(tech.metrics).toBeDefined();
        expect(tech.metrics.complexity).toBeGreaterThanOrEqual(1);
        expect(tech.metrics.complexity).toBeLessThanOrEqual(5);
      });
      
      // Generate comparison and verify data flow
      const comparisonResult = comparisonEngine.generateComparison(parseResult.query, technologies);
      
      // Verify comparison result structure
      expect(comparisonResult.comparisons).toHaveLength(technologies.length);
      comparisonResult.comparisons.forEach(comparison => {
        expect(comparison.technology).toBeDefined();
        expect(comparison.strengths).toBeInstanceOf(Array);
        expect(comparison.weaknesses).toBeInstanceOf(Array);
        expect(comparison.recommendedFor).toBeInstanceOf(Array);
      });
      
      // Verify formatting preserves all data
      const formattedOutput = formatter.formatComparison(comparisonResult);
      technologies.forEach(tech => {
        expect(formattedOutput).toContain(tech.name);
      });
    });

    it('should handle alias resolution across all components', async () => {
      const input = 'rest vs graphql';
      
      const parseResult = parser.parseQueryWithErrors(input);
      expect(parseResult.query.subjects).toEqual(['REST API', 'GraphQL']);
      
      const technologies = parseResult.query.subjects
        .map(subject => knowledgeBase.getTechnology(subject))
        .filter((tech): tech is TechnologyEntry => tech !== null);
      
      expect(technologies).toHaveLength(2);
      expect(technologies[0]?.name).toBe('REST API');
      expect(technologies[1]?.name).toBe('GraphQL');
      
      const comparisonResult = comparisonEngine.generateComparison(parseResult.query, technologies);
      const formattedOutput = formatter.formatComparison(comparisonResult);
      
      expect(formattedOutput).toContain('REST API');
      expect(formattedOutput).toContain('GraphQL');
    });

    it('should handle fuzzy matching across all components', async () => {
      const input = 'reactjs vs angular';
      
      const parseResult = parser.parseQueryWithErrors(input);
      expect(parseResult.query.subjects).toContain('React');
      expect(parseResult.query.subjects).toContain('Angular');
      
      const technologies = parseResult.query.subjects
        .map(subject => knowledgeBase.getTechnology(subject))
        .filter((tech): tech is TechnologyEntry => tech !== null);
      
      expect(technologies.length).toBeGreaterThanOrEqual(2);
      
      const comparisonResult = comparisonEngine.generateComparison(parseResult.query, technologies);
      const formattedOutput = formatter.formatComparison(comparisonResult);
      
      expect(formattedOutput).toContain('React');
      expect(formattedOutput).toContain('Angular');
    });
  });

  describe('Performance integration tests', () => {
    it('should complete full workflow within performance requirements', async () => {
      const input = 'React vs Angular vs Vue vs Svelte';
      
      const startTime = Date.now();
      
      const parseResult = parser.parseQueryWithErrors(input);
      const technologies = parseResult.query.subjects
        .map(subject => knowledgeBase.getTechnology(subject))
        .filter((tech): tech is TechnologyEntry => tech !== null);
      const comparisonResult = comparisonEngine.generateComparison(parseResult.query, technologies);
      const formattedOutput = formatter.formatComparison(comparisonResult);
      
      const endTime = Date.now();
      const duration = endTime - startTime;
      
      expect(duration).toBeLessThan(2000); // Under 2 seconds
      expect(formattedOutput).toContain('🔍 Comparison');
    });

    it('should handle multiple queries efficiently', async () => {
      const queries = [
        'React vs Angular',
        'AWS vs Google Cloud vs Azure',
        'MySQL vs PostgreSQL vs MongoDB',
        'REST vs GraphQL vs gRPC',
        'Vue vs Svelte'
      ];

      const startTime = Date.now();
      
      for (const input of queries) {
        const parseResult = parser.parseQueryWithErrors(input);
        const technologies = parseResult.query.subjects
          .map(subject => knowledgeBase.getTechnology(subject))
          .filter((tech): tech is TechnologyEntry => tech !== null);
        const comparisonResult = comparisonEngine.generateComparison(parseResult.query, technologies);
        const formattedOutput = formatter.formatComparison(comparisonResult);
        
        expect(formattedOutput).toContain('🔍 Comparison');
      }
      
      const endTime = Date.now();
      const totalDuration = endTime - startTime;
      const averageDuration = totalDuration / queries.length;
      
      expect(averageDuration).toBeLessThan(2000); // Each query under 2 seconds on average
    });
  });
});