import { ComparisonEngine } from './ComparisonEngine';
import { KnowledgeBase } from '../knowledge/KnowledgeBase';
import { ParsedQuery } from '../types';

describe('ComparisonEngine Integration', () => {
  let engine: ComparisonEngine;
  let knowledgeBase: KnowledgeBase;

  beforeEach(() => {
    engine = new ComparisonEngine();
    knowledgeBase = new KnowledgeBase();
    knowledgeBase.loadAllTechnologies();
  });

  it('should work with real technology data from knowledge base', () => {
    const query: ParsedQuery = {
      subjects: ['React', 'Vue.js'],
      originalInput: 'Compare React vs Vue.js',
      queryType: 'comparison'
    };

    const react = knowledgeBase.getTechnology('React');
    const vue = knowledgeBase.getTechnology('Vue.js');

    expect(react).toBeDefined();
    expect(vue).toBeDefined();

    const technologies = [react!, vue!];
    const result = engine.generateComparison(query, technologies);

    expect(result.comparisons).toHaveLength(2);
    expect(result.tradeOffs.length).toBeGreaterThan(0);
    expect(result.recommendations.length).toBeGreaterThan(0);
    expect(result.summary).toContain('React');
    expect(result.summary).toContain('Vue.js');
  });

  it('should handle multi-technology comparison', () => {
    const query: ParsedQuery = {
      subjects: ['AWS', 'Google Cloud', 'Azure'],
      originalInput: 'Compare AWS vs Google Cloud vs Azure',
      queryType: 'comparison'
    };

    const aws = knowledgeBase.getTechnology('AWS');
    const gcp = knowledgeBase.getTechnology('Google Cloud');
    const azure = knowledgeBase.getTechnology('Azure');

    expect(aws).toBeDefined();
    expect(gcp).toBeDefined();
    expect(azure).toBeDefined();

    const technologies = [aws!, gcp!, azure!];
    const result = engine.generateComparison(query, technologies);

    expect(result.comparisons).toHaveLength(3);
    expect(result.tradeOffs.length).toBeGreaterThan(0);
    expect(result.recommendations.length).toBeGreaterThan(0);
    
    // Should have scenario-based recommendations
    const hasScenarioRecommendations = result.recommendations.some(r => 
      r.includes('For rapid prototyping:') || 
      r.includes('For enterprise production:') ||
      r.includes('For startup/budget-conscious:')
    );
    expect(hasScenarioRecommendations).toBe(true);
  });

  it('should generate advanced recommendations with real data', () => {
    const react = knowledgeBase.getTechnology('React');
    const angular = knowledgeBase.getTechnology('Angular');

    expect(react).toBeDefined();
    expect(angular).toBeDefined();

    const technologies = [react!, angular!];
    const analysis = engine.generateAdvancedRecommendations(technologies);

    expect(analysis.decisionTree.root.question).toBeTruthy();
    expect(analysis.priorityAnalysis.rankedTechnologies).toHaveLength(2);
    expect(analysis.bestForAnalysis).toBeDefined();
    expect(analysis.riskAssessment[react!.name]).toBeDefined();
    expect(analysis.riskAssessment[angular!.name]).toBeDefined();
    expect(analysis.finalRecommendation.primaryChoice).toBeDefined();
  });
});