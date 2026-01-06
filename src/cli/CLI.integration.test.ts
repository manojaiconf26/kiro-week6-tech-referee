/**
 * Integration tests for CLI class
 * Tests end-to-end workflows, error handling, and multi-option comparisons
 */
import { CLI } from './CLI';

describe('CLI Integration Tests', () => {
  let cli: CLI;

  beforeEach(() => {
    cli = new CLI();
  });

  describe('End-to-end comparison workflows', () => {
    it('should handle complete React vs Angular comparison workflow', async () => {
      const result = await (cli as any).processQuery('Compare React vs Angular');
      
      expect(result).toContain('React');
      expect(result).toContain('Angular');
      expect(result).toContain('🔍 Comparison');
      expect(result).toContain('Strengths');
      expect(result).toContain('Weaknesses');
      expect(result).toContain('Trade-offs');
      expect(result).toContain('Recommendations');
    });

    it('should handle complete cloud provider comparison workflow', async () => {
      const result = await (cli as any).processQuery('AWS vs Google Cloud vs Azure');
      
      expect(result).toContain('AWS');
      expect(result).toContain('Google Cloud');
      expect(result).toContain('Azure');
      expect(result).toContain('🔍 Comparison');
      expect(result).toContain('📊 Comparison Matrix');
    });

    it('should handle database comparison workflow', async () => {
      const result = await (cli as any).processQuery('MySQL vs PostgreSQL vs MongoDB');
      
      expect(result).toContain('MySQL');
      expect(result).toContain('PostgreSQL');
      expect(result).toContain('MongoDB');
      expect(result).toContain('🔍 Comparison');
      expect(result).toContain('Trade-offs');
    });

    it('should handle API technology comparison workflow', async () => {
      const result = await (cli as any).processQuery('REST vs GraphQL vs gRPC');
      
      expect(result).toContain('REST');
      expect(result).toContain('GraphQL');
      expect(result).toContain('gRPC');
      expect(result).toContain('🔍 Comparison');
    });
  });

  describe('Error handling scenarios', () => {
    it('should handle unknown technology gracefully', async () => {
      const result = await (cli as any).processQuery('React vs UnknownFramework');
      
      expect(result).toContain('Unknown technology');
      expect(result).toContain('UnknownFramework');
      expect(result).toContain('Supported technologies include');
    });

    it('should handle multiple unknown technologies', async () => {
      const result = await (cli as any).processQuery('UnknownTech1 vs UnknownTech2');
      
      expect(result).toContain('Unknown technologies');
      expect(result).toContain('UnknownTech1');
      expect(result).toContain('UnknownTech2');
    });

    it('should handle insufficient subjects', async () => {
      const result = await (cli as any).processQuery('React');
      
      expect(result).toContain('No technologies found');
      expect(result).toContain('at least 2 technologies');
    });

    it('should handle empty query', async () => {
      const result = await (cli as any).processQuery('');
      
      expect(result).toContain('No technologies found');
      expect(result).toContain('at least 2 technologies');
    });

    it('should handle too many technologies', async () => {
      const result = await (cli as any).processQuery('React vs Angular vs Vue vs Svelte vs MySQL vs PostgreSQL');
      
      expect(result).toContain('Too many technologies');
      expect(result).toContain('limit to 5 or fewer');
    });

    it('should provide suggestions for similar technologies', async () => {
      const result = await (cli as any).processQuery('XYZFramework vs Angular');
      
      expect(result).toContain('Unknown technology');
      expect(result).toContain('XYZFramework');
      expect(result).toContain('Angular'); // Should suggest Angular
    });
  });

  describe('Multi-option comparison scenarios', () => {
    it('should handle 3-way frontend framework comparison', async () => {
      const result = await (cli as any).processQuery('React vs Angular vs Vue');
      
      expect(result).toContain('React');
      expect(result).toContain('Angular');
      expect(result).toContain('Vue');
      expect(result).toContain('📊 Comparison Matrix');
    });

    it('should handle 4-way database comparison', async () => {
      const result = await (cli as any).processQuery('MySQL vs PostgreSQL vs MongoDB vs Redis');
      
      expect(result).toContain('MySQL');
      expect(result).toContain('PostgreSQL');
      expect(result).toContain('MongoDB');
      expect(result).toContain('Redis');
      expect(result).toContain('🔍 Comparison');
    });

    it('should handle mixed category comparison', async () => {
      const result = await (cli as any).processQuery('React vs REST API');
      
      expect(result).toContain('React');
      expect(result).toContain('REST API');
      expect(result).toContain('🔍 Comparison');
      // Should handle cross-category comparison gracefully
    });
  });

  describe('Query format variations', () => {
    it('should handle "Compare X vs Y" format', async () => {
      const result = await (cli as any).processQuery('Compare React vs Angular');
      
      expect(result).toContain('React');
      expect(result).toContain('Angular');
      expect(result).toContain('🔍 Comparison');
    });

    it('should handle "X or Y" format', async () => {
      const result = await (cli as any).processQuery('React or Angular');
      
      expect(result).toContain('React');
      expect(result).toContain('Angular');
      expect(result).toContain('🔍 Comparison');
    });

    it('should handle "X and Y" format', async () => {
      const result = await (cli as any).processQuery('React and Angular');
      
      expect(result).toContain('React');
      expect(result).toContain('Angular');
      expect(result).toContain('🔍 Comparison');
    });

    it('should handle comma-separated format', async () => {
      const result = await (cli as any).processQuery('React, Angular, Vue');
      
      expect(result).toContain('React');
      expect(result).toContain('Angular');
      expect(result).toContain('Vue');
      expect(result).toContain('🔍 Comparison');
    });

    it('should handle case-insensitive input', async () => {
      const result = await (cli as any).processQuery('react vs angular');
      
      expect(result).toContain('React');
      expect(result).toContain('Angular');
      expect(result).toContain('🔍 Comparison');
    });
  });

  describe('Component integration', () => {
    it('should integrate parser, knowledge base, comparison engine, and formatter', async () => {
      const result = await (cli as any).processQuery('AWS vs Google Cloud');
      
      // Should show parser worked (recognized technologies)
      expect(result).toContain('AWS');
      expect(result).toContain('Google Cloud');
      
      // Should show knowledge base worked (has technology data)
      expect(result).toContain('Strengths');
      expect(result).toContain('Weaknesses');
      
      // Should show comparison engine worked (generated analysis)
      expect(result).toContain('Trade-offs');
      expect(result).toContain('Recommendations');
      
      // Should show formatter worked (structured output)
      expect(result).toContain('🔍 Comparison');
      expect(result).toMatch(/[📊🔍💡]/); // Should contain emojis from formatter
    });

    it('should handle alias resolution through the full pipeline', async () => {
      const result = await (cli as any).processQuery('rest vs graphql');
      
      expect(result).toContain('REST API');
      expect(result).toContain('GraphQL');
      expect(result).toContain('🔍 Comparison');
    });

    it('should handle fuzzy matching through the full pipeline', async () => {
      const result = await (cli as any).processQuery('reactjs vs angular');
      
      expect(result).toContain('React');
      expect(result).toContain('Angular');
      expect(result).toContain('🔍 Comparison');
    });
  });

  describe('Performance and reliability', () => {
    it('should complete comparison within reasonable time', async () => {
      const startTime = Date.now();
      const result = await (cli as any).processQuery('React vs Angular vs Vue');
      const endTime = Date.now();
      
      expect(endTime - startTime).toBeLessThan(2000); // Under 2 seconds
      expect(result).toContain('🔍 Comparison');
    });

    it('should handle multiple sequential queries', async () => {
      const queries = [
        'React vs Angular',
        'AWS vs Google Cloud',
        'MySQL vs PostgreSQL',
        'REST vs GraphQL'
      ];

      for (const query of queries) {
        const result = await (cli as any).processQuery(query);
        expect(result).toContain('🔍 Comparison');
      }
    });

    it('should maintain consistent output format across different queries', async () => {
      const queries = [
        'React vs Angular',
        'AWS vs Google Cloud vs Azure',
        'MySQL vs PostgreSQL vs MongoDB vs Redis'
      ];

      for (const query of queries) {
        const result = await (cli as any).processQuery(query);
        expect(result).toContain('🔍 Comparison');
        expect(result).toContain('Strengths');
        expect(result).toContain('Weaknesses');
        expect(result).toContain('Trade-offs');
        expect(result).toContain('Recommendations');
      }
    });
  });
});