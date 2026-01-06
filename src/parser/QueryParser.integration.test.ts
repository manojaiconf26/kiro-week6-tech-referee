/**
 * Integration test to verify QueryParser works with real KnowledgeBase data
 */
import { QueryParser } from './QueryParser';
import { KnowledgeBase } from '../knowledge/KnowledgeBase';

describe('QueryParser Integration Tests', () => {
  let knowledgeBase: KnowledgeBase;
  let parser: QueryParser;

  beforeEach(() => {
    knowledgeBase = new KnowledgeBase();
    knowledgeBase.loadAllTechnologies();
    parser = new QueryParser(knowledgeBase);
  });

  it('should parse "Compare React vs Angular" format', () => {
    const result = parser.parseQuery('Compare React vs Angular');
    expect(result.subjects).toEqual(['React', 'Angular']);
    expect(result.queryType).toBe('comparison');
  });

  it('should parse "X vs Y vs Z" multi-option format', () => {
    const result = parser.parseQuery('AWS vs Google Cloud vs Azure');
    expect(result.subjects).toEqual(['AWS', 'Google Cloud', 'Azure']);
    expect(result.queryType).toBe('comparison');
  });

  it('should parse case-insensitive input', () => {
    const result = parser.parseQuery('react vs angular');
    expect(result.subjects).toEqual(['React', 'Angular']);
  });

  it('should handle unknown technologies with suggestions', () => {
    const result = parser.parseQueryWithErrors('React vs UnknownFramework');
    expect(result.query.subjects).toEqual(['React']);
    expect(result.unknownTechnologies).toEqual(['UnknownFramework']);
    expect(result.suggestions.has('UnknownFramework')).toBe(true);
  });

  it('should validate query with sufficient subjects', () => {
    const result = parser.validateQuery(['React', 'Angular']);
    expect(result.isValid).toBe(true);
  });

  it('should reject query with insufficient subjects', () => {
    const result = parser.validateQuery(['React']);
    expect(result.isValid).toBe(false);
    expect(result.errorMessage!).toContain('at least 2 technologies');
  });

  it('should generate error message for unknown technologies', () => {
    const unknownTechs = ['UnknownTech'];
    const suggestions = new Map([['UnknownTech', ['React', 'Angular']]]);
    const message = parser.generateErrorMessage(unknownTechs, suggestions);
    
    expect(message).toContain('Unknown technology');
    expect(message).toContain('React, Angular');
  });
});