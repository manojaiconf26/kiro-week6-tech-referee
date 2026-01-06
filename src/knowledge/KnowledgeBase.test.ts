import { KnowledgeBase } from './KnowledgeBase';

describe('KnowledgeBase', () => {
  let knowledgeBase: KnowledgeBase;

  beforeEach(() => {
    knowledgeBase = new KnowledgeBase();
  });

  test('should load all technologies successfully', () => {
    knowledgeBase.loadAllTechnologies();
    
    // Should have technologies from all categories
    expect(knowledgeBase.getTechnologyCount()).toBeGreaterThan(0);
    
    // Test API technologies
    expect(knowledgeBase.getTechnology('REST API')).toBeDefined();
    expect(knowledgeBase.getTechnology('rest')).toBeDefined(); // alias
    expect(knowledgeBase.getTechnology('GraphQL')).toBeDefined();
    
    // Test frontend frameworks
    expect(knowledgeBase.getTechnology('React')).toBeDefined();
    expect(knowledgeBase.getTechnology('reactjs')).toBeDefined(); // alias
    expect(knowledgeBase.getTechnology('Vue.js')).toBeDefined();
    
    // Test cloud providers
    expect(knowledgeBase.getTechnology('AWS')).toBeDefined();
    expect(knowledgeBase.getTechnology('amazon web services')).toBeDefined(); // alias
    expect(knowledgeBase.getTechnology('Google Cloud')).toBeDefined();
    
    // Test database technologies
    expect(knowledgeBase.getTechnology('MySQL')).toBeDefined();
    expect(knowledgeBase.getTechnology('postgres')).toBeDefined(); // alias
    expect(knowledgeBase.getTechnology('MongoDB')).toBeDefined();
  });

  test('should find technologies by category', () => {
    knowledgeBase.loadAllTechnologies();
    
    const apiTechs = knowledgeBase.getTechnologiesByCategory('api');
    expect(apiTechs.length).toBe(4); // REST, SOAP, GraphQL, gRPC
    
    const frontendTechs = knowledgeBase.getTechnologiesByCategory('frontend');
    expect(frontendTechs.length).toBe(4); // React, Angular, Vue, Svelte
    
    const cloudTechs = knowledgeBase.getTechnologiesByCategory('cloud');
    expect(cloudTechs.length).toBe(3); // AWS, Google Cloud, Azure
    
    const dbTechs = knowledgeBase.getTechnologiesByCategory('database');
    expect(dbTechs.length).toBe(4); // MySQL, PostgreSQL, MongoDB, Redis
  });

  test('should handle unknown technologies gracefully', () => {
    knowledgeBase.loadAllTechnologies();
    
    expect(knowledgeBase.getTechnology('UnknownTech')).toBeUndefined();
    expect(knowledgeBase.hasTechnology('UnknownTech')).toBe(false);
  });

  test('should provide similar name suggestions', () => {
    knowledgeBase.loadAllTechnologies();
    
    const suggestions = knowledgeBase.findSimilarNames('reac', 3);
    expect(suggestions).toContain('React');
  });

  test('should validate technology entries', () => {
    expect(() => {
      knowledgeBase.addTechnology({
        name: '',
        aliases: [],
        category: 'api',
        description: 'Test',
        pros: ['Pro'],
        cons: ['Con'],
        bestFor: ['Use case'],
        metrics: { complexity: 1, performance: 1, popularity: 1, cost: 1 },
        learningCurve: 'easy',
        maturity: 'stable'
      });
    }).toThrow('Technology name is required');
  });
});