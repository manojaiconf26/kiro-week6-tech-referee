/**
 * Performance tests for the Dynamic Comparison Tool
 * Tests response time requirements (under 2 seconds) and memory usage constraints (under 100MB)
 */
import { CLI } from './cli/CLI';
import { QueryParser } from './parser/QueryParser';
import { KnowledgeBase } from './knowledge/KnowledgeBase';
import { ComparisonEngine } from './comparison/ComparisonEngine';
import { OutputFormatter } from './output/OutputFormatter';

describe('Performance Tests', () => {
  let cli: CLI;
  let knowledgeBase: KnowledgeBase;
  let parser: QueryParser;
  let comparisonEngine: ComparisonEngine;
  let formatter: OutputFormatter;

  beforeEach(() => {
    cli = new CLI();
    knowledgeBase = new KnowledgeBase();
    knowledgeBase.loadAllTechnologies();
    parser = new QueryParser(knowledgeBase);
    comparisonEngine = new ComparisonEngine();
    formatter = new OutputFormatter();
  });

  describe('Response Time Requirements (under 2 seconds)', () => {
    it('should complete simple 2-technology comparison within 2 seconds', async () => {
      const startTime = Date.now();
      const result = await (cli as any).processQuery('React vs Angular');
      const endTime = Date.now();
      
      const duration = endTime - startTime;
      expect(duration).toBeLessThan(2000);
      expect(result).toContain('🔍 Comparison');
    });

    it('should complete 3-technology comparison within 2 seconds', async () => {
      const startTime = Date.now();
      const result = await (cli as any).processQuery('React vs Angular vs Vue');
      const endTime = Date.now();
      
      const duration = endTime - startTime;
      expect(duration).toBeLessThan(2000);
      expect(result).toContain('🔍 Comparison');
    });

    it('should complete 4-technology comparison within 2 seconds', async () => {
      const startTime = Date.now();
      const result = await (cli as any).processQuery('AWS vs Google Cloud vs Azure vs MongoDB');
      const endTime = Date.now();
      
      const duration = endTime - startTime;
      expect(duration).toBeLessThan(2000);
      expect(result).toContain('🔍 Comparison');
    });

    it('should complete maximum 5-technology comparison within 2 seconds', async () => {
      const startTime = Date.now();
      const result = await (cli as any).processQuery('React vs Angular vs Vue vs Svelte vs MySQL');
      const endTime = Date.now();
      
      const duration = endTime - startTime;
      expect(duration).toBeLessThan(2000);
      expect(result).toContain('🔍 Comparison');
    });

    it('should handle complex query parsing within 2 seconds', async () => {
      const startTime = Date.now();
      const result = await (cli as any).processQuery('Compare REST API vs GraphQL vs gRPC for microservices');
      const endTime = Date.now();
      
      const duration = endTime - startTime;
      expect(duration).toBeLessThan(2000);
      expect(result).toContain('🔍 Comparison');
    });

    it('should handle error scenarios within 2 seconds', async () => {
      const startTime = Date.now();
      const result = await (cli as any).processQuery('UnknownTech1 vs UnknownTech2');
      const endTime = Date.now();
      
      const duration = endTime - startTime;
      expect(duration).toBeLessThan(2000);
      expect(result).toContain('Unknown technologies');
    });
  });

  describe('Component Performance Tests', () => {
    it('should parse queries quickly', async () => {
      const queries = [
        'React vs Angular',
        'AWS vs Google Cloud vs Azure',
        'MySQL vs PostgreSQL vs MongoDB vs Redis',
        'REST vs GraphQL vs gRPC',
        'Compare Vue vs Svelte'
      ];

      const startTime = Date.now();
      
      for (const query of queries) {
        const parseResult = parser.parseQueryWithErrors(query);
        expect(parseResult.query.subjects.length).toBeGreaterThan(0);
      }
      
      const endTime = Date.now();
      const totalDuration = endTime - startTime;
      const averageDuration = totalDuration / queries.length;
      
      expect(averageDuration).toBeLessThan(100); // Each parse under 100ms
    });

    it('should generate comparisons quickly', async () => {
      const technologies = [
        knowledgeBase.getTechnology('React')!,
        knowledgeBase.getTechnology('Angular')!,
        knowledgeBase.getTechnology('Vue.js')!
      ];

      const query = {
        subjects: ['React', 'Angular', 'Vue.js'],
        originalInput: 'React vs Angular vs Vue',
        queryType: 'comparison' as const
      };

      const startTime = Date.now();
      
      for (let i = 0; i < 10; i++) {
        const result = comparisonEngine.generateComparison(query, technologies);
        expect(result.comparisons.length).toBe(3);
      }
      
      const endTime = Date.now();
      const totalDuration = endTime - startTime;
      const averageDuration = totalDuration / 10;
      
      expect(averageDuration).toBeLessThan(200); // Each comparison under 200ms
    });

    it('should format output quickly', async () => {
      const technologies = [
        knowledgeBase.getTechnology('React')!,
        knowledgeBase.getTechnology('Angular')!
      ];

      const query = {
        subjects: ['React', 'Angular'],
        originalInput: 'React vs Angular',
        queryType: 'comparison' as const
      };

      const comparisonResult = comparisonEngine.generateComparison(query, technologies);

      const startTime = Date.now();
      
      for (let i = 0; i < 20; i++) {
        const formatted = formatter.formatComparison(comparisonResult);
        expect(formatted).toContain('🔍 Comparison');
      }
      
      const endTime = Date.now();
      const totalDuration = endTime - startTime;
      const averageDuration = totalDuration / 20;
      
      expect(averageDuration).toBeLessThan(50); // Each format under 50ms
    });
  });

  describe('Batch Performance Tests', () => {
    it('should handle multiple sequential queries efficiently', async () => {
      const queries = [
        'React vs Angular',
        'AWS vs Google Cloud',
        'MySQL vs PostgreSQL',
        'REST vs GraphQL',
        'Vue vs Svelte',
        'MongoDB vs Redis',
        'gRPC vs SOAP',
        'Azure vs AWS',
        'Angular vs Vue',
        'PostgreSQL vs MongoDB'
      ];

      const startTime = Date.now();
      
      for (const query of queries) {
        const result = await (cli as any).processQuery(query);
        expect(result).toContain('🔍 Comparison');
      }
      
      const endTime = Date.now();
      const totalDuration = endTime - startTime;
      const averageDuration = totalDuration / queries.length;
      
      expect(averageDuration).toBeLessThan(2000); // Each query under 2 seconds
      expect(totalDuration).toBeLessThan(15000); // Total under 15 seconds
    });

    it('should handle concurrent-like processing efficiently', async () => {
      const queries = [
        'React vs Angular vs Vue',
        'AWS vs Google Cloud vs Azure',
        'MySQL vs PostgreSQL vs MongoDB'
      ];

      const startTime = Date.now();
      
      // Simulate concurrent processing by running all queries
      const promises = queries.map(query => (cli as any).processQuery(query));
      const results = await Promise.all(promises);
      
      const endTime = Date.now();
      const totalDuration = endTime - startTime;
      
      results.forEach(result => {
        expect(result).toContain('🔍 Comparison');
      });
      
      expect(totalDuration).toBeLessThan(5000); // All queries under 5 seconds total
    });
  });

  describe('Memory Usage Tests', () => {
    it('should not consume excessive memory during processing', async () => {
      const initialMemory = process.memoryUsage();
      
      // Process multiple queries to test memory usage
      const queries = [
        'React vs Angular vs Vue vs Svelte',
        'AWS vs Google Cloud vs Azure',
        'MySQL vs PostgreSQL vs MongoDB vs Redis',
        'REST vs GraphQL vs gRPC vs SOAP'
      ];

      for (const query of queries) {
        const result = await (cli as any).processQuery(query);
        expect(result).toContain('🔍 Comparison');
      }
      
      const finalMemory = process.memoryUsage();
      const memoryIncrease = finalMemory.heapUsed - initialMemory.heapUsed;
      const memoryIncreaseMB = memoryIncrease / (1024 * 1024);
      
      // Memory increase should be reasonable (under 50MB for this test)
      expect(memoryIncreaseMB).toBeLessThan(50);
    });

    it('should handle large knowledge base efficiently', async () => {
      const initialMemory = process.memoryUsage();
      
      // Load knowledge base multiple times to test memory efficiency
      for (let i = 0; i < 5; i++) {
        const kb = new KnowledgeBase();
        kb.loadAllTechnologies();
        expect(kb.getTechnologyCount()).toBeGreaterThan(0);
      }
      
      const finalMemory = process.memoryUsage();
      const memoryIncrease = finalMemory.heapUsed - initialMemory.heapUsed;
      const memoryIncreaseMB = memoryIncrease / (1024 * 1024);
      
      // Memory increase should be reasonable
      expect(memoryIncreaseMB).toBeLessThan(30);
    });

    it('should maintain stable memory usage over time', async () => {
      const memoryReadings: number[] = [];
      
      // Take memory readings during processing
      for (let i = 0; i < 10; i++) {
        const result = await (cli as any).processQuery('React vs Angular');
        expect(result).toContain('🔍 Comparison');
        
        const memory = process.memoryUsage();
        memoryReadings.push(memory.heapUsed / (1024 * 1024)); // Convert to MB
      }
      
      // Check that memory usage doesn't grow significantly over time
      const firstReading = memoryReadings[0];
      const lastReading = memoryReadings[memoryReadings.length - 1];
      const memoryGrowth = lastReading - firstReading;
      
      expect(memoryGrowth).toBeLessThan(20); // Less than 20MB growth
    });
  });

  describe('Stress Tests', () => {
    it('should handle rapid successive queries', async () => {
      const startTime = Date.now();
      
      // Rapid fire queries
      for (let i = 0; i < 20; i++) {
        const result = await (cli as any).processQuery('React vs Angular');
        expect(result).toContain('🔍 Comparison');
      }
      
      const endTime = Date.now();
      const totalDuration = endTime - startTime;
      const averageDuration = totalDuration / 20;
      
      expect(averageDuration).toBeLessThan(2000); // Each query under 2 seconds
    });

    it('should handle complex multi-technology comparisons efficiently', async () => {
      const complexQueries = [
        'React vs Angular vs Vue vs Svelte vs Next.js',
        'AWS vs Google Cloud vs Azure vs MongoDB vs Redis',
        'MySQL vs PostgreSQL vs MongoDB vs Redis vs Cassandra'
      ];

      const startTime = Date.now();
      
      for (const query of complexQueries) {
        // Some of these technologies might not exist, but should still process quickly
        const result = await (cli as any).processQuery(query);
        expect(result.length).toBeGreaterThan(0); // Should return some result
      }
      
      const endTime = Date.now();
      const totalDuration = endTime - startTime;
      const averageDuration = totalDuration / complexQueries.length;
      
      expect(averageDuration).toBeLessThan(2000); // Each query under 2 seconds
    });
  });

  describe('Edge Case Performance', () => {
    it('should handle empty queries quickly', async () => {
      const startTime = Date.now();
      
      for (let i = 0; i < 10; i++) {
        const result = await (cli as any).processQuery('');
        expect(result).toContain('No technologies found');
      }
      
      const endTime = Date.now();
      const totalDuration = endTime - startTime;
      const averageDuration = totalDuration / 10;
      
      expect(averageDuration).toBeLessThan(100); // Each empty query under 100ms
    });

    it('should handle unknown technologies quickly', async () => {
      const startTime = Date.now();
      
      const unknownQueries = [
        'UnknownTech1 vs UnknownTech2',
        'FakeTech vs AnotherFakeTech',
        'NonExistent vs AlsoNonExistent'
      ];
      
      for (const query of unknownQueries) {
        const result = await (cli as any).processQuery(query);
        expect(result).toContain('Unknown');
      }
      
      const endTime = Date.now();
      const totalDuration = endTime - startTime;
      const averageDuration = totalDuration / unknownQueries.length;
      
      expect(averageDuration).toBeLessThan(1000); // Each unknown query under 1 second
    });

    it('should handle very long query strings efficiently', async () => {
      const longQuery = 'Compare React vs Angular vs Vue vs Svelte for building modern web applications with TypeScript support and good performance characteristics';
      
      const startTime = Date.now();
      const result = await (cli as any).processQuery(longQuery);
      const endTime = Date.now();
      
      const duration = endTime - startTime;
      expect(duration).toBeLessThan(2000);
      expect(result).toContain('🔍 Comparison');
    });
  });
});