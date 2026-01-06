import { OutputFormatter } from './OutputFormatter';
import { ComparisonResult, TechnologyComparison, ViewOptions } from '../types';

describe('OutputFormatter', () => {
  let formatter: OutputFormatter;
  let mockComparisonResult: ComparisonResult;

  beforeEach(() => {
    formatter = new OutputFormatter();
    
    // Create mock data for testing
    const mockTech1: TechnologyComparison = {
      technology: {
        name: 'React',
        aliases: ['reactjs'],
        category: 'frontend',
        description: 'A JavaScript library for building user interfaces.',
        pros: ['Component-based architecture', 'Large ecosystem'],
        cons: ['Steep learning curve', 'Frequent updates'],
        bestFor: ['Single-page applications', 'Interactive UIs'],
        metrics: { complexity: 3, performance: 4, popularity: 5, cost: 5 },
        learningCurve: 'medium',
        maturity: 'mature'
      },
      strengths: ['Component-based architecture', 'Large ecosystem'],
      weaknesses: ['Steep learning curve', 'Frequent updates'],
      recommendedFor: ['Single-page applications', 'Interactive UIs']
    };

    const mockTech2: TechnologyComparison = {
      technology: {
        name: 'Angular',
        aliases: ['angularjs'],
        category: 'frontend',
        description: 'A platform for building mobile and desktop web applications.',
        pros: ['Full framework', 'TypeScript support'],
        cons: ['Complex architecture', 'Large bundle size'],
        bestFor: ['Enterprise applications', 'Large teams'],
        metrics: { complexity: 4, performance: 3, popularity: 4, cost: 5 },
        learningCurve: 'hard',
        maturity: 'mature'
      },
      strengths: ['Full framework', 'TypeScript support'],
      weaknesses: ['Complex architecture', 'Large bundle size'],
      recommendedFor: ['Enterprise applications', 'Large teams']
    };

    mockComparisonResult = {
      query: {
        subjects: ['React', 'Angular'],
        originalInput: 'React vs Angular',
        queryType: 'comparison'
      },
      comparisons: [mockTech1, mockTech2],
      tradeOffs: [
        'React offers more flexibility but requires more setup decisions',
        'Angular provides more structure but has a steeper learning curve'
      ],
      recommendations: [
        'Choose React for smaller teams and flexible architectures',
        'Choose Angular for large enterprise applications'
      ],
      summary: 'Both are excellent choices with different strengths for different use cases.'
    };
  });

  test('should format detailed view by default', () => {
    const result = formatter.formatComparison(mockComparisonResult);
    
    expect(result).toContain('🔍 Comparison: React vs Angular');
    expect(result).toContain('📋 React');
    expect(result).toContain('📋 Angular');
    expect(result).toContain('📊 Comparison Matrix');
    expect(result).toContain('⚖️  Trade-offs');
    expect(result).toContain('💡 Recommendations');
    expect(result).toContain('📝 Summary');
  });

  test('should format summary view correctly', () => {
    const options: ViewOptions = { format: 'summary' };
    const result = formatter.formatComparison(mockComparisonResult, options);
    
    expect(result).toContain('🔍 React vs Angular');
    expect(result).toContain('React: A JavaScript library for building user interfaces');
    expect(result).toContain('Angular: A platform for building mobile and desktop web applications');
    expect(result).toContain('⚖️  Key Trade-offs:');
    expect(result).toContain('💡 Choose React for smaller teams');
    expect(result).toContain('📝 Both are excellent choices');
  });

  test('should format table view correctly', () => {
    const options: ViewOptions = { format: 'table' };
    const result = formatter.formatComparison(mockComparisonResult, options);
    
    expect(result).toContain('React vs Angular - Comparison Table');
    expect(result).toContain('Technology');
    expect(result).toContain('Complexity');
    expect(result).toContain('Performance');
    expect(result).toContain('Strengths & Weaknesses');
    expect(result).toContain('Summary: Both are excellent choices');
  });

  test('should format console view correctly', () => {
    const options: ViewOptions = { format: 'console', maxWidth: 80 };
    const result = formatter.formatComparison(mockComparisonResult, options);
    
    expect(result).toContain('═'.repeat(80));
    expect(result).toContain('React vs Angular');
    expect(result).toContain('TRADE-OFFS:');
    expect(result).toContain('SUMMARY:');
    expect(result).toContain('─'.repeat(80));
  });

  test('should handle console view with side-by-side comparison for 2 technologies', () => {
    const options: ViewOptions = { format: 'console', maxWidth: 80 };
    const result = formatter.formatComparison(mockComparisonResult, options);
    
    expect(result).toContain('React');
    expect(result).toContain('Angular');
    expect(result).toContain('│'); // Side-by-side separator
    expect(result).toContain('METRICS');
  });

  test('should respect view options for including/excluding sections', () => {
    const options: ViewOptions = { 
      format: 'detailed', 
      includeMetrics: false, 
      includeRecommendations: false 
    };
    const result = formatter.formatComparison(mockComparisonResult, options);
    
    expect(result).not.toContain('📊 Comparison Matrix');
    expect(result).not.toContain('💡 Recommendations');
    expect(result).toContain('📋 React');
    expect(result).toContain('⚖️  Trade-offs');
  });

  test('should handle single technology comparison', () => {
    const singleTechResult = {
      ...mockComparisonResult,
      comparisons: [mockComparisonResult.comparisons[0]]
    };
    
    const result = formatter.formatComparison(singleTechResult);
    expect(result).toContain('📋 React');
    expect(result).not.toContain('📊 Comparison Matrix'); // No matrix for single tech
  });

  test('should format error messages correctly', () => {
    const error = {
      type: 'unknown_technology' as const,
      message: 'Unknown technology: UnknownTech',
      suggestions: ['React', 'Angular', 'Vue.js']
    };
    
    const result = formatter.formatError(error);
    
    expect(result).toContain('❓ Unknown technology: UnknownTech');
    expect(result).toContain('💡 Suggestions:');
    expect(result).toContain('• React');
    expect(result).toContain('• Angular');
    expect(result).toContain('• Vue.js');
  });

  test('should handle empty trade-offs and recommendations', () => {
    const emptyResult = {
      ...mockComparisonResult,
      tradeOffs: [],
      recommendations: []
    };
    
    const result = formatter.formatComparison(emptyResult);
    expect(result).not.toContain('⚖️  Trade-offs');
    expect(result).not.toContain('💡 Recommendations');
  });
});