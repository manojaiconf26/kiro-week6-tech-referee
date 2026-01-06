import { TechnologyEntry, TechnologyCategory } from '../types';
import { apiTechnologies } from './data/apiTechnologies';
import { frontendFrameworks } from './data/frontendFrameworks';
import { cloudProviders } from './data/cloudProviders';
import { databaseTechnologies } from './data/databaseTechnologies';

/**
 * KnowledgeBase class for storing and retrieving technology information
 * Organized by categories with alias resolution and lookup capabilities
 */
export class KnowledgeBase {
  private technologies: Map<string, TechnologyEntry> = new Map();
  private aliases: Map<string, string> = new Map();
  private categorizedTechnologies: Map<TechnologyCategory, Set<string>> = new Map();

  constructor() {
    // Initialize category maps
    const categories: TechnologyCategory[] = ['api', 'frontend', 'cloud', 'database', 'language'];
    categories.forEach(category => {
      this.categorizedTechnologies.set(category, new Set());
    });
  }

  /**
   * Add a technology entry to the knowledge base
   * @param entry - Technology entry to add
   */
  addTechnology(entry: TechnologyEntry): void {
    // Validate the entry
    this.validateTechnologyEntry(entry);

    // Normalize the name for consistent lookup
    const normalizedName = this.normalizeName(entry.name);
    
    // Store the technology
    this.technologies.set(normalizedName, entry);
    
    // Add to category index
    const categorySet = this.categorizedTechnologies.get(entry.category);
    if (categorySet) {
      categorySet.add(normalizedName);
    }
    
    // Register aliases
    entry.aliases.forEach(alias => {
      const normalizedAlias = this.normalizeName(alias);
      this.aliases.set(normalizedAlias, normalizedName);
    });
    
    // Also register the main name as an alias to itself for consistent lookup
    this.aliases.set(normalizedName, normalizedName);
  }

  /**
   * Look up a technology by name or alias
   * @param name - Technology name or alias
   * @returns Technology entry if found, undefined otherwise
   */
  getTechnology(name: string): TechnologyEntry | undefined {
    const normalizedName = this.normalizeName(name);
    
    // First try direct lookup
    let technology = this.technologies.get(normalizedName);
    if (technology) {
      return technology;
    }
    
    // Try alias resolution
    const canonicalName = this.aliases.get(normalizedName);
    if (canonicalName) {
      return this.technologies.get(canonicalName);
    }
    
    return undefined;
  }

  /**
   * Get all technologies in a specific category
   * @param category - Technology category
   * @returns Array of technology entries
   */
  getTechnologiesByCategory(category: TechnologyCategory): TechnologyEntry[] {
    const categorySet = this.categorizedTechnologies.get(category);
    if (!categorySet) {
      return [];
    }
    
    const technologies: TechnologyEntry[] = [];
    categorySet.forEach(normalizedName => {
      const technology = this.technologies.get(normalizedName);
      if (technology) {
        technologies.push(technology);
      }
    });
    
    return technologies;
  }

  /**
   * Get all technology names (for fuzzy matching and suggestions)
   * @returns Array of all technology names and aliases
   */
  getAllNames(): string[] {
    const names: string[] = [];
    
    // Add all technology names
    this.technologies.forEach(tech => {
      names.push(tech.name);
    });
    
    // Add all aliases
    this.technologies.forEach(tech => {
      names.push(...tech.aliases);
    });
    
    return names;
  }

  /**
   * Find similar technology names for suggestions
   * @param name - Input name to find similarities for
   * @param maxSuggestions - Maximum number of suggestions to return
   * @returns Array of similar technology names
   */
  findSimilarNames(name: string, maxSuggestions: number = 3): string[] {
    const normalizedInput = this.normalizeName(name);
    const allNames = this.getAllNames();
    
    // Simple similarity scoring based on string inclusion and length
    const similarities = allNames
      .map(techName => ({
        name: techName,
        score: this.calculateSimilarity(normalizedInput, this.normalizeName(techName))
      }))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, maxSuggestions)
      .map(item => item.name);
    
    return similarities;
  }

  /**
   * Check if a technology exists in the knowledge base
   * @param name - Technology name or alias to check
   * @returns True if technology exists, false otherwise
   */
  hasTechnology(name: string): boolean {
    return this.getTechnology(name) !== undefined;
  }

  /**
   * Get the total number of technologies in the knowledge base
   * @returns Number of technologies
   */
  getTechnologyCount(): number {
    return this.technologies.size;
  }

  /**
   * Normalize a name for consistent lookup
   * @param name - Name to normalize
   * @returns Normalized name
   */
  private normalizeName(name: string): string {
    return name.toLowerCase().trim().replace(/[^a-z0-9]/g, '');
  }

  /**
   * Calculate similarity between two normalized names
   * @param name1 - First name
   * @param name2 - Second name
   * @returns Similarity score (higher is more similar)
   */
  private calculateSimilarity(name1: string, name2: string): number {
    if (name1 === name2) return 100;
    if (name1.includes(name2) || name2.includes(name1)) return 80;
    
    // Simple character overlap scoring
    const chars1 = new Set(name1.split(''));
    const chars2 = new Set(name2.split(''));
    const intersection = new Set([...chars1].filter(x => chars2.has(x)));
    const union = new Set([...chars1, ...chars2]);
    
    return Math.floor((intersection.size / union.size) * 60);
  }

  /**
   * Load API technologies into the knowledge base
   */
  loadApiTechnologies(): void {
    apiTechnologies.forEach(tech => {
      this.addTechnology(tech);
    });
  }

  /**
   * Load frontend frameworks into the knowledge base
   */
  loadFrontendFrameworks(): void {
    frontendFrameworks.forEach(tech => {
      this.addTechnology(tech);
    });
  }

  /**
   * Load cloud providers into the knowledge base
   */
  loadCloudProviders(): void {
    cloudProviders.forEach(tech => {
      this.addTechnology(tech);
    });
  }

  /**
   * Load database technologies into the knowledge base
   */
  loadDatabaseTechnologies(): void {
    databaseTechnologies.forEach(tech => {
      this.addTechnology(tech);
    });
  }

  /**
   * Load all technology categories into the knowledge base
   */
  loadAllTechnologies(): void {
    this.loadApiTechnologies();
    this.loadFrontendFrameworks();
    this.loadCloudProviders();
    this.loadDatabaseTechnologies();
  }

  /**
   * Validate a technology entry before adding it
   * @param entry - Technology entry to validate
   * @throws Error if validation fails
   */
  private validateTechnologyEntry(entry: TechnologyEntry): void {
    if (!entry.name || entry.name.trim().length === 0) {
      throw new Error('Technology name is required');
    }
    
    if (!entry.category) {
      throw new Error('Technology category is required');
    }
    
    if (!['api', 'frontend', 'cloud', 'database', 'language'].includes(entry.category)) {
      throw new Error(`Invalid category: ${entry.category}`);
    }
    
    if (!entry.description || entry.description.trim().length === 0) {
      throw new Error('Technology description is required');
    }
    
    if (!Array.isArray(entry.aliases)) {
      throw new Error('Aliases must be an array');
    }
    
    if (!Array.isArray(entry.pros) || entry.pros.length === 0) {
      throw new Error('At least one pro is required');
    }
    
    if (!Array.isArray(entry.cons) || entry.cons.length === 0) {
      throw new Error('At least one con is required');
    }
    
    if (!Array.isArray(entry.bestFor) || entry.bestFor.length === 0) {
      throw new Error('At least one best use case is required');
    }
    
    if (!entry.metrics) {
      throw new Error('Metrics are required');
    }
    
    // Validate metrics are within range 1-5
    const { complexity, performance, popularity, cost } = entry.metrics;
    if ([complexity, performance, popularity, cost].some(metric => 
      typeof metric !== 'number' || metric < 1 || metric > 5)) {
      throw new Error('All metrics must be numbers between 1 and 5');
    }
    
    if (!['easy', 'medium', 'hard'].includes(entry.learningCurve)) {
      throw new Error('Learning curve must be easy, medium, or hard');
    }
    
    if (!['new', 'stable', 'mature'].includes(entry.maturity)) {
      throw new Error('Maturity must be new, stable, or mature');
    }
  }
}