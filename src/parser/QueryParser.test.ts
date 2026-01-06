import { QueryParser } from './QueryParser';
import { KnowledgeBase } from '../knowledge/KnowledgeBase';

describe('QueryParser', () => {
  let parser: QueryParser;
  let knowledgeBase: KnowledgeBase;

  beforeEach(() => {
    knowledgeBase = new KnowledgeBase();
    knowledgeBase.loadAllTechnologies();
    parser = new QueryParser(knowledgeBase);
  });

  describe('parseQuery', () => {
    it('should parse "Compare X vs Y" format', () => {
      const result = parser.parseQuery('Compare React vs Angular');
      expect(result.subjects).toEqual(['React', 'Angular']);
      expect(result.queryType).toBe('comparison');
      expect(result.originalInput).toBe('Compare React vs Angular');
    });

    it('should parse "X vs Y" format without "compare"', () => {
      const result = parser.parseQuery('React vs Angular');
      expect(result.subjects).toEqual(['React', 'Angular']);
      expect(result.queryType).toBe('comparison');
    });

    it('should parse "X vs Y vs Z" multi-option format', () => {
      const result = parser.parseQuery('AWS vs Google Cloud vs Azure');
      expect(result.subjects).toEqual(['AWS', 'Google Cloud', 'Azure']);
      expect(result.queryType).toBe('comparison');
    });

    it('should parse "X or Y" format', () => {
      const result = parser.parseQuery('React or Angular');
      expect(result.subjects).toEqual(['React', 'Angular']);
      expect(result.queryType).toBe('comparison');
    });

    it('should parse "X and Y" format', () => {
      const result = parser.parseQuery('React and Angular');
      expect(result.subjects).toEqual(['React', 'Angular']);
      expect(result.queryType).toBe('comparison');
    });

    it('should parse comma-separated format', () => {
      const result = parser.parseQuery('React, Angular, Vue');
      expect(result.subjects).toEqual(['React', 'Angular', 'Vue.js']);
      expect(result.queryType).toBe('comparison');
    });

    it('should handle empty input', () => {
      const result = parser.parseQuery('');
      expect(result.subjects).toEqual([]);
      expect(result.queryType).toBe('unknown');
    });

    it('should normalize technology names', () => {
      const result = parser.parseQuery('react vs angular');
      expect(result.subjects).toEqual(['React', 'Angular']);
      expect(result.queryType).toBe('comparison');
    });
  });

  describe('parseQueryWithErrors', () => {
    it('should identify unknown technologies', () => {
      const result = parser.parseQueryWithErrors('React vs UnknownTech');
      expect(result.query.subjects).toEqual(['React']);
      expect(result.unknownTechnologies).toEqual(['UnknownTech']);
      expect(result.suggestions.has('UnknownTech')).toBe(true);
    });

    it('should provide suggestions for similar technologies', () => {
      const result = parser.parseQueryWithErrors('UnknownFramework vs Angular');
      expect(result.query.subjects).toEqual(['Angular']);
      expect(result.unknownTechnologies).toEqual(['UnknownFramework']);
      const suggestions = result.suggestions.get('UnknownFramework');
      expect(suggestions).toBeDefined();
      expect(suggestions!.length).toBeGreaterThan(0);
    });
  });

  describe('validateQuery', () => {
    it('should validate queries with 2+ subjects', () => {
      const result = parser.validateQuery(['React', 'Angular']);
      expect(result.isValid).toBe(true);
    });

    it('should reject queries with no subjects', () => {
      const result = parser.validateQuery([]);
      expect(result.isValid).toBe(false);
      expect(result.errorMessage).toContain('No technologies found');
    });

    it('should reject queries with only one subject', () => {
      const result = parser.validateQuery(['React']);
      expect(result.isValid).toBe(false);
      expect(result.errorMessage).toContain('Only found "React"');
    });

    it('should reject queries with too many subjects', () => {
      const result = parser.validateQuery(['A', 'B', 'C', 'D', 'E', 'F']);
      expect(result.isValid).toBe(false);
      expect(result.errorMessage).toContain('Too many technologies');
    });
  });

  describe('error handling', () => {
    it('should generate helpful error messages', () => {
      const unknownTechs = ['UnknownTech'];
      const suggestions = new Map([['UnknownTech', ['React', 'Angular']]]);
      const message = parser.generateErrorMessage(unknownTechs, suggestions);
      
      expect(message).toContain('Unknown technology: UnknownTech');
      expect(message).toContain('Try: React, Angular');
      expect(message).toContain('Supported technologies include');
    });
  });
});