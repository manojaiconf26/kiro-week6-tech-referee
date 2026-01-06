import { ComparisonEngine } from './ComparisonEngine';
import { TechnologyEntry, ParsedQuery } from '../types';

describe('ComparisonEngine', () => {
  let engine: ComparisonEngine;
  let sampleTechnologies: TechnologyEntry[];
  let sampleQuery: ParsedQuery;

  beforeEach(() => {
    engine = new ComparisonEngine();
    
    sampleTechnologies = [
      {
        name: 'React',
        aliases: ['react', 'reactjs'],
        category: 'frontend',
        description: 'A JavaScript library for building user interfaces',
        pros: ['Component-based architecture', 'Large ecosystem', 'Virtual DOM'],
        cons: ['Steep learning curve', 'Frequent updates'],
        bestFor: ['Single-page applications', 'Interactive UIs'],
        metrics: {
          complexity: 3,
          performance: 4,
          popularity: 5,
          cost: 5
        },
        learningCurve: 'medium',
        maturity: 'mature'
      },
      {
        name: 'Vue.js',
        aliases: ['vue', 'vuejs'],
        category: 'frontend',
        description: 'Progressive JavaScript framework',
        pros: ['Easy to learn', 'Flexible', 'Good documentation'],
        cons: ['Smaller ecosystem', 'Less job market'],
        bestFor: ['Rapid prototyping', 'Small to medium projects'],
        metrics: {
          complexity: 2,
          performance: 4,
          popularity: 4,
          cost: 5
        },
        learningCurve: 'easy',
        maturity: 'stable'
      }
    ];

    sampleQuery = {
      subjects: ['React', 'Vue.js'],
      originalInput: 'Compare React vs Vue.js',
      queryType: 'comparison'
    };
  });

  describe('generateComparison', () => {
    it('should generate a comprehensive comparison', () => {
      const result = engine.generateComparison(sampleQuery, sampleTechnologies);

      expect(result.query).toBe(sampleQuery);
      expect(result.comparisons).toHaveLength(2);
      expect(result.tradeOffs.length).toBeGreaterThan(0);
      expect(result.recommendations.length).toBeGreaterThan(0);
      expect(result.summary).toBeTruthy();
    });

    it('should handle empty technology array', () => {
      const result = engine.generateComparison(sampleQuery, []);

      expect(result.comparisons).toHaveLength(0);
      expect(result.summary).toBe('No technologies found for comparison.');
    });

    it('should generate technology comparisons with strengths and weaknesses', () => {
      const result = engine.generateComparison(sampleQuery, sampleTechnologies);

      result.comparisons.forEach(comparison => {
        expect(comparison.technology).toBeDefined();
        expect(comparison.strengths.length).toBeGreaterThan(0);
        expect(comparison.weaknesses.length).toBeGreaterThan(0);
        expect(comparison.recommendedFor.length).toBeGreaterThan(0);
      });
    });
  });

  describe('generateMultiDimensionalComparison', () => {
    it('should generate multi-dimensional analysis', () => {
      const result = engine.generateMultiDimensionalComparison(sampleTechnologies);

      expect(result.matrix).toBeDefined();
      expect(result.insights.length).toBeGreaterThan(0);
      expect(result.decisionGuidance).toBeDefined();
      expect(result.dimensions).toHaveLength(6);

      // Check matrix structure
      sampleTechnologies.forEach(tech => {
        expect(result.matrix[tech.name]).toBeDefined();
        result.dimensions.forEach(dimension => {
          expect(typeof result.matrix[tech.name][dimension]).toBe('number');
          expect(result.matrix[tech.name][dimension]).toBeGreaterThanOrEqual(1);
          expect(result.matrix[tech.name][dimension]).toBeLessThanOrEqual(5);
        });
      });
    });
  });

  describe('generateAdvancedRecommendations', () => {
    it('should generate comprehensive recommendation analysis', () => {
      const result = engine.generateAdvancedRecommendations(sampleTechnologies);

      expect(result.decisionTree).toBeDefined();
      expect(result.priorityAnalysis).toBeDefined();
      expect(result.bestForAnalysis).toBeDefined();
      expect(result.riskAssessment).toBeDefined();
      expect(result.finalRecommendation).toBeDefined();

      // Check priority analysis
      expect(result.priorityAnalysis.rankedTechnologies).toHaveLength(2);
      expect(result.priorityAnalysis.topChoice).toBeDefined();

      // Check risk assessment
      sampleTechnologies.forEach(tech => {
        expect(result.riskAssessment[tech.name]).toBeDefined();
        expect(['low', 'medium', 'high']).toContain(result.riskAssessment[tech.name].level);
      });

      // Check final recommendation
      expect(result.finalRecommendation.primaryChoice).toBeDefined();
      expect(['low', 'medium', 'high']).toContain(result.finalRecommendation.confidence);
      expect(result.finalRecommendation.reasoning.length).toBeGreaterThan(0);
      expect(result.finalRecommendation.nextSteps.length).toBeGreaterThan(0);
    });

    it('should handle custom user priorities', () => {
      const userPriorities = {
        performance: 0.5,
        cost: 0.2,
        learningCurve: 0.2,
        popularity: 0.1,
        maturity: 0.0
      };

      const result = engine.generateAdvancedRecommendations(sampleTechnologies, userPriorities);

      expect(result.priorityAnalysis.priorities).toEqual(userPriorities);
      
      // The technology with higher performance should rank higher
      const reactComparison = result.priorityAnalysis.rankedTechnologies.find(r => r.technology.name === 'React');
      const vueComparison = result.priorityAnalysis.rankedTechnologies.find(r => r.technology.name === 'Vue.js');
      
      expect(reactComparison).toBeDefined();
      expect(vueComparison).toBeDefined();
      
      // Both have same performance (4), so scores should be close
      expect(Math.abs(reactComparison!.score - vueComparison!.score)).toBeLessThan(1);
    });
  });
});