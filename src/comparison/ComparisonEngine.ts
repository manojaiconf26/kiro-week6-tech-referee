import { TechnologyEntry, ComparisonResult, ParsedQuery, TechnologyComparison } from '../types';

/**
 * ComparisonEngine class for generating structured comparisons between technologies
 * Handles multi-dimensional analysis and recommendation generation
 */
export class ComparisonEngine {
  /**
   * Generate a comprehensive comparison between technologies
   * @param query - Parsed query with subjects to compare
   * @param technologies - Array of technology entries to compare
   * @returns Complete comparison result
   */
  generateComparison(query: ParsedQuery, technologies: TechnologyEntry[]): ComparisonResult {
    if (technologies.length === 0) {
      return {
        query,
        comparisons: [],
        tradeOffs: [],
        recommendations: [],
        summary: 'No technologies found for comparison.'
      };
    }

    // Generate individual technology comparisons
    const comparisons = technologies.map(tech => this.generateTechnologyComparison(tech, technologies));
    
    // Generate multi-dimensional analysis
    const multiDimensionalAnalysis = this.generateMultiDimensionalComparison(technologies);
    
    // Generate trade-offs analysis (enhanced with multi-dimensional insights)
    const tradeOffs = [
      ...this.generateTradeOffs(technologies),
      ...multiDimensionalAnalysis.insights
    ];
    
    // Generate recommendations (enhanced with decision guidance)
    const recommendations = [
      ...this.generateRecommendations(technologies),
      ...this.generateScenarioRecommendations(multiDimensionalAnalysis.decisionGuidance)
    ];
    
    // Generate summary
    const summary = this.generateSummary(technologies, tradeOffs);

    return {
      query,
      comparisons,
      tradeOffs,
      recommendations,
      summary
    };
  }

  /**
   * Generate comparison analysis for a single technology
   * @param technology - Technology to analyze
   * @param allTechnologies - All technologies in the comparison for context
   * @returns Technology comparison result
   */
  private generateTechnologyComparison(technology: TechnologyEntry, allTechnologies: TechnologyEntry[]): TechnologyComparison {
    // Extract strengths from pros and metrics
    const strengths = [...technology.pros];
    
    // Add metric-based strengths
    if (technology.metrics.performance >= 4) {
      strengths.push('High performance');
    }
    if (technology.metrics.popularity >= 4) {
      strengths.push('Widely adopted');
    }
    if (technology.metrics.cost >= 4) {
      strengths.push('Cost-effective');
    }
    if (technology.metrics.complexity <= 2) {
      strengths.push('Simple to use');
    }

    // Extract weaknesses from cons and metrics
    const weaknesses = [...technology.cons];
    
    // Add metric-based weaknesses
    if (technology.metrics.performance <= 2) {
      weaknesses.push('Performance limitations');
    }
    if (technology.metrics.popularity <= 2) {
      weaknesses.push('Limited community support');
    }
    if (technology.metrics.cost <= 2) {
      weaknesses.push('Higher cost');
    }
    if (technology.metrics.complexity >= 4) {
      weaknesses.push('Complex to implement');
    }

    return {
      technology,
      strengths,
      weaknesses,
      recommendedFor: [...technology.bestFor]
    };
  }

  /**
   * Generate trade-offs analysis between technologies
   * @param technologies - Technologies to analyze
   * @returns Array of trade-off descriptions
   */
  private generateTradeOffs(technologies: TechnologyEntry[]): string[] {
    if (technologies.length < 2) {
      return [];
    }

    const tradeOffs: string[] = [];

    // Performance vs Complexity trade-offs
    const performanceRange = this.getMetricRange(technologies, 'performance');
    const complexityRange = this.getMetricRange(technologies, 'complexity');
    
    if (performanceRange.max - performanceRange.min >= 2) {
      const highPerf = technologies.find(t => t.metrics.performance === performanceRange.max);
      const lowPerf = technologies.find(t => t.metrics.performance === performanceRange.min);
      if (highPerf && lowPerf) {
        tradeOffs.push(`${highPerf.name} offers better performance than ${lowPerf.name}, but may require more expertise to implement effectively.`);
      }
    }

    // Cost vs Features trade-offs
    const costRange = this.getMetricRange(technologies, 'cost');
    if (costRange.max - costRange.min >= 2) {
      const lowCost = technologies.find(t => t.metrics.cost === costRange.max); // Higher cost score = lower actual cost
      const highCost = technologies.find(t => t.metrics.cost === costRange.min);
      if (lowCost && highCost) {
        tradeOffs.push(`${lowCost.name} is more cost-effective than ${highCost.name}, but ${highCost.name} may offer more enterprise features.`);
      }
    }

    // Popularity vs Innovation trade-offs
    const popularityRange = this.getMetricRange(technologies, 'popularity');
    if (popularityRange.max - popularityRange.min >= 2) {
      const popular = technologies.find(t => t.metrics.popularity === popularityRange.max);
      const niche = technologies.find(t => t.metrics.popularity === popularityRange.min);
      if (popular && niche) {
        tradeOffs.push(`${popular.name} has larger community support than ${niche.name}, but ${niche.name} might offer more innovative features.`);
      }
    }

    // Learning curve considerations
    const learningCurves = technologies.map(t => t.learningCurve);
    if (learningCurves.includes('easy') && learningCurves.includes('hard')) {
      const easy = technologies.find(t => t.learningCurve === 'easy');
      const hard = technologies.find(t => t.learningCurve === 'hard');
      if (easy && hard) {
        tradeOffs.push(`${easy.name} is easier to learn than ${hard.name}, but ${hard.name} may offer more advanced capabilities once mastered.`);
      }
    }

    return tradeOffs;
  }

  /**
   * Generate recommendations based on technology characteristics
   * @param technologies - Technologies to analyze
   * @returns Array of recommendation strings
   */
  private generateRecommendations(technologies: TechnologyEntry[]): string[] {
    const recommendations: string[] = [];

    if (technologies.length === 0) {
      return recommendations;
    }

    // Find best technology for different scenarios
    const bestPerformance = technologies.reduce((best, current) => 
      current.metrics.performance > best.metrics.performance ? current : best
    );
    
    const easiestToLearn = technologies.reduce((easiest, current) => {
      const learningOrder = { 'easy': 1, 'medium': 2, 'hard': 3 };
      return learningOrder[current.learningCurve] < learningOrder[easiest.learningCurve] ? current : easiest;
    });
    
    const mostCostEffective = technologies.reduce((best, current) => 
      current.metrics.cost > best.metrics.cost ? current : best
    );
    
    const mostPopular = technologies.reduce((best, current) => 
      current.metrics.popularity > best.metrics.popularity ? current : best
    );

    // Generate scenario-based recommendations
    if (technologies.length > 1) {
      recommendations.push(`For maximum performance: Choose ${bestPerformance.name}`);
      recommendations.push(`For beginners: Start with ${easiestToLearn.name}`);
      recommendations.push(`For cost-conscious projects: Consider ${mostCostEffective.name}`);
      recommendations.push(`For community support: Go with ${mostPopular.name}`);
    }

    // Add category-specific recommendations
    const categories = [...new Set(technologies.map(t => t.category))];
    if (categories.length === 1) {
      const category = categories[0];
      switch (category) {
        case 'api':
          recommendations.push('Consider your team\'s experience with REST principles and documentation requirements');
          break;
        case 'frontend':
          recommendations.push('Evaluate based on your team size, project complexity, and long-term maintenance needs');
          break;
        case 'cloud':
          recommendations.push('Factor in existing infrastructure, compliance requirements, and regional availability');
          break;
        case 'database':
          recommendations.push('Consider data structure, scalability requirements, and consistency needs');
          break;
      }
    }

    return recommendations;
  }

  /**
   * Generate a summary of the comparison
   * @param technologies - Technologies being compared
   * @param tradeOffs - Trade-offs identified
   * @returns Summary string
   */
  private generateSummary(technologies: TechnologyEntry[], tradeOffs: string[]): string {
    if (technologies.length === 0) {
      return 'No technologies to compare.';
    }

    if (technologies.length === 1) {
      const tech = technologies[0];
      return `${tech.name} is a ${tech.maturity} ${tech.category} technology with a ${tech.learningCurve} learning curve. ${tech.description}`;
    }

    const techNames = technologies.map(t => t.name).join(', ');
    const categories = [...new Set(technologies.map(t => t.category))];
    const categoryText = categories.length === 1 ? `${categories[0]} technologies` : 'technologies from different categories';
    
    let summary = `Comparing ${techNames} - ${categoryText} with different strengths and trade-offs. `;
    
    if (tradeOffs.length > 0) {
      summary += 'Key considerations include performance vs complexity, cost vs features, and learning curve vs capabilities.';
    }

    return summary;
  }

  /**
   * Get the range (min/max) of a specific metric across technologies
   * @param technologies - Technologies to analyze
   * @param metric - Metric to analyze
   * @returns Object with min and max values
   */
  private getMetricRange(technologies: TechnologyEntry[], metric: keyof TechnologyEntry['metrics']): { min: number; max: number } {
    const values = technologies.map(t => t.metrics[metric]);
    return {
      min: Math.min(...values),
      max: Math.max(...values)
    };
  }

  /**
   * Advanced recommendation system with decision trees and priority-based analysis
   * @param technologies - Technologies to analyze
   * @param userPriorities - Optional user-specified priorities
   * @returns Comprehensive recommendation analysis
   */
  generateAdvancedRecommendations(technologies: TechnologyEntry[], userPriorities?: UserPriorities): RecommendationAnalysis {
    const decisionTree = this.buildDecisionTree(technologies);
    const priorityAnalysis = this.analyzePriorities(technologies, userPriorities);
    const bestForAnalysis = this.generateBestForAnalysis(technologies);
    const riskAssessment = this.assessTechnologyRisks(technologies);

    return {
      decisionTree,
      priorityAnalysis,
      bestForAnalysis,
      riskAssessment,
      finalRecommendation: this.generateFinalRecommendation(technologies, priorityAnalysis, riskAssessment)
    };
  }

  /**
   * Build decision tree for technology selection
   * @param technologies - Technologies to analyze
   * @returns Decision tree structure
   */
  private buildDecisionTree(technologies: TechnologyEntry[]): DecisionTree {
    const root: DecisionNode = {
      question: "What is your primary concern?",
      options: [
        {
          answer: "Performance and scalability",
          condition: (tech) => tech.metrics.performance >= 4,
          nextQuestion: {
            question: "How important is team expertise?",
            options: [
              {
                answer: "Very important (prefer simpler options)",
                condition: (tech) => tech.learningCurve === 'easy' || tech.learningCurve === 'medium',
                recommendations: technologies.filter(t => t.metrics.performance >= 4 && t.learningCurve !== 'hard')
              },
              {
                answer: "Not critical (can handle complexity)",
                condition: (tech) => true,
                recommendations: technologies.filter(t => t.metrics.performance >= 4)
              }
            ]
          }
        },
        {
          answer: "Cost and budget constraints",
          condition: (tech) => tech.metrics.cost >= 4,
          nextQuestion: {
            question: "Do you need enterprise support?",
            options: [
              {
                answer: "Yes, enterprise support is crucial",
                condition: (tech) => tech.metrics.popularity >= 4 && tech.maturity === 'mature',
                recommendations: technologies.filter(t => t.metrics.cost >= 4 && t.metrics.popularity >= 4 && t.maturity === 'mature')
              },
              {
                answer: "No, community support is sufficient",
                condition: (tech) => true,
                recommendations: technologies.filter(t => t.metrics.cost >= 4)
              }
            ]
          }
        },
        {
          answer: "Ease of learning and adoption",
          condition: (tech) => tech.learningCurve === 'easy',
          nextQuestion: {
            question: "What's your timeline?",
            options: [
              {
                answer: "Need to ship quickly (weeks)",
                condition: (tech) => tech.learningCurve === 'easy' && tech.metrics.complexity <= 3,
                recommendations: technologies.filter(t => t.learningCurve === 'easy' && t.metrics.complexity <= 3)
              },
              {
                answer: "Have time for proper implementation (months)",
                condition: (tech) => tech.learningCurve === 'easy',
                recommendations: technologies.filter(t => t.learningCurve === 'easy')
              }
            ]
          }
        },
        {
          answer: "Long-term stability and support",
          condition: (tech) => tech.maturity === 'mature' && tech.metrics.popularity >= 4,
          recommendations: technologies.filter(t => t.maturity === 'mature' && t.metrics.popularity >= 4)
        }
      ]
    };

    return { root };
  }

  /**
   * Analyze technologies based on user priorities
   * @param technologies - Technologies to analyze
   * @param userPriorities - User-specified priorities
   * @returns Priority-based analysis
   */
  private analyzePriorities(technologies: TechnologyEntry[], userPriorities?: UserPriorities): PriorityAnalysis {
    const defaultPriorities: UserPriorities = {
      performance: 0.2,
      cost: 0.2,
      learningCurve: 0.2,
      popularity: 0.2,
      maturity: 0.2
    };

    const priorities = userPriorities || defaultPriorities;
    const scoredTechnologies: ScoredTechnology[] = [];

    technologies.forEach(tech => {
      let totalScore = 0;
      let explanation: string[] = [];

      // Performance score
      const perfScore = tech.metrics.performance * priorities.performance;
      totalScore += perfScore;
      if (priorities.performance > 0.1) {
        explanation.push(`Performance: ${tech.metrics.performance}/5 (weight: ${Math.round(priorities.performance * 100)}%)`);
      }

      // Cost score
      const costScore = tech.metrics.cost * priorities.cost;
      totalScore += costScore;
      if (priorities.cost > 0.1) {
        explanation.push(`Cost-effectiveness: ${tech.metrics.cost}/5 (weight: ${Math.round(priorities.cost * 100)}%)`);
      }

      // Learning curve score (inverted - easier is better)
      const learningScores = { 'easy': 5, 'medium': 3, 'hard': 1 };
      const learningScore = learningScores[tech.learningCurve] * priorities.learningCurve;
      totalScore += learningScore;
      if (priorities.learningCurve > 0.1) {
        explanation.push(`Learning curve: ${tech.learningCurve} (weight: ${Math.round(priorities.learningCurve * 100)}%)`);
      }

      // Popularity score
      const popScore = tech.metrics.popularity * priorities.popularity;
      totalScore += popScore;
      if (priorities.popularity > 0.1) {
        explanation.push(`Community support: ${tech.metrics.popularity}/5 (weight: ${Math.round(priorities.popularity * 100)}%)`);
      }

      // Maturity score
      const maturityScores = { 'new': 2, 'stable': 4, 'mature': 5 };
      const matScore = maturityScores[tech.maturity] * priorities.maturity;
      totalScore += matScore;
      if (priorities.maturity > 0.1) {
        explanation.push(`Maturity: ${tech.maturity} (weight: ${Math.round(priorities.maturity * 100)}%)`);
      }

      scoredTechnologies.push({
        technology: tech,
        score: totalScore,
        explanation
      });
    });

    // Sort by score (highest first)
    scoredTechnologies.sort((a, b) => b.score - a.score);

    return {
      rankedTechnologies: scoredTechnologies,
      topChoice: scoredTechnologies[0],
      priorities
    };
  }

  /**
   * Generate "best for" analysis based on technology characteristics
   * @param technologies - Technologies to analyze
   * @returns Best-for analysis
   */
  private generateBestForAnalysis(technologies: TechnologyEntry[]): BestForAnalysis {
    const categories: { [key: string]: TechnologyEntry[] } = {
      'Beginners': technologies.filter(t => t.learningCurve === 'easy'),
      'High Performance': technologies.filter(t => t.metrics.performance >= 4),
      'Budget-Conscious': technologies.filter(t => t.metrics.cost >= 4),
      'Enterprise': technologies.filter(t => t.maturity === 'mature' && t.metrics.popularity >= 4),
      'Rapid Prototyping': technologies.filter(t => t.learningCurve === 'easy' && t.metrics.complexity <= 3),
      'Scalable Solutions': technologies.filter(t => t.metrics.performance >= 4 && t.maturity !== 'new'),
      'Community-Driven': technologies.filter(t => t.metrics.popularity >= 4),
      'Cutting-Edge': technologies.filter(t => t.maturity === 'new' || (t.maturity === 'stable' && t.metrics.performance >= 4))
    };

    const analysis: { [category: string]: CategoryAnalysis } = {};

    Object.entries(categories).forEach(([category, techs]) => {
      if (techs.length > 0) {
        const best = techs.reduce((prev, current) => {
          // Simple scoring for "best in category"
          const prevScore = this.calculateCategoryScore(prev, category);
          const currentScore = this.calculateCategoryScore(current, category);
          return currentScore > prevScore ? current : prev;
        });

        analysis[category] = {
          bestChoice: best,
          alternatives: techs.filter(t => t !== best).slice(0, 2), // Top 2 alternatives
          reasoning: this.generateCategoryReasoning(best, category)
        };
      }
    });

    return analysis;
  }

  /**
   * Calculate score for a technology in a specific category
   * @param tech - Technology to score
   * @param category - Category to score for
   * @returns Category-specific score
   */
  private calculateCategoryScore(tech: TechnologyEntry, category: string): number {
    switch (category) {
      case 'Beginners':
        return tech.learningCurve === 'easy' ? 5 : (tech.learningCurve === 'medium' ? 3 : 1);
      case 'High Performance':
        return tech.metrics.performance;
      case 'Budget-Conscious':
        return tech.metrics.cost;
      case 'Enterprise':
        return (tech.maturity === 'mature' ? 3 : 1) + tech.metrics.popularity;
      case 'Rapid Prototyping':
        return (tech.learningCurve === 'easy' ? 3 : 1) + (5 - tech.metrics.complexity);
      case 'Scalable Solutions':
        return tech.metrics.performance + (tech.maturity === 'mature' ? 2 : (tech.maturity === 'stable' ? 1 : 0));
      case 'Community-Driven':
        return tech.metrics.popularity;
      case 'Cutting-Edge':
        return (tech.maturity === 'new' ? 3 : 1) + tech.metrics.performance;
      default:
        return 3;
    }
  }

  /**
   * Generate reasoning for category choice
   * @param tech - Chosen technology
   * @param category - Category
   * @returns Reasoning string
   */
  private generateCategoryReasoning(tech: TechnologyEntry, category: string): string {
    switch (category) {
      case 'Beginners':
        return `${tech.name} has a ${tech.learningCurve} learning curve with good documentation and community support.`;
      case 'High Performance':
        return `${tech.name} excels in performance (${tech.metrics.performance}/5) and is optimized for demanding applications.`;
      case 'Budget-Conscious':
        return `${tech.name} offers excellent cost-effectiveness (${tech.metrics.cost}/5) with minimal licensing or infrastructure costs.`;
      case 'Enterprise':
        return `${tech.name} is ${tech.maturity} with strong community support (${tech.metrics.popularity}/5), ideal for mission-critical applications.`;
      case 'Rapid Prototyping':
        return `${tech.name} combines ease of use with low complexity, perfect for quick development cycles.`;
      case 'Scalable Solutions':
        return `${tech.name} offers high performance (${tech.metrics.performance}/5) with proven stability for scaling.`;
      case 'Community-Driven':
        return `${tech.name} has exceptional community support (${tech.metrics.popularity}/5) with extensive resources and third-party tools.`;
      case 'Cutting-Edge':
        return `${tech.name} represents the latest innovations in the field with strong performance characteristics.`;
      default:
        return `${tech.name} is well-suited for this use case.`;
    }
  }

  /**
   * Assess risks associated with each technology choice
   * @param technologies - Technologies to assess
   * @returns Risk assessment
   */
  private assessTechnologyRisks(technologies: TechnologyEntry[]): RiskAssessment {
    const risks: { [techName: string]: TechnologyRisk } = {};

    technologies.forEach(tech => {
      const riskFactors: string[] = [];
      let riskLevel: 'low' | 'medium' | 'high' = 'low';

      // Learning curve risks
      if (tech.learningCurve === 'hard') {
        riskFactors.push('Steep learning curve may slow initial development');
        riskLevel = 'medium';
      }

      // Maturity risks
      if (tech.maturity === 'new') {
        riskFactors.push('New technology may have undiscovered issues or breaking changes');
        riskLevel = tech.learningCurve === 'hard' ? 'high' : 'medium';
      }

      // Popularity risks
      if (tech.metrics.popularity <= 2) {
        riskFactors.push('Limited community support may make troubleshooting difficult');
        riskLevel = riskLevel === 'high' ? 'high' : 'medium';
      }

      // Complexity risks
      if (tech.metrics.complexity >= 4) {
        riskFactors.push('High complexity may increase maintenance burden');
        if (riskLevel === 'low') riskLevel = 'medium';
      }

      // Cost risks
      if (tech.metrics.cost <= 2) {
        riskFactors.push('Higher costs may impact project budget');
        if (riskLevel === 'low') riskLevel = 'medium';
      }

      // Performance risks
      if (tech.metrics.performance <= 2) {
        riskFactors.push('Performance limitations may require optimization or scaling solutions');
        if (riskLevel === 'low') riskLevel = 'medium';
      }

      risks[tech.name] = {
        level: riskLevel,
        factors: riskFactors,
        mitigation: this.generateRiskMitigation(tech, riskFactors)
      };
    });

    return risks;
  }

  /**
   * Generate risk mitigation strategies
   * @param tech - Technology
   * @param riskFactors - Identified risk factors
   * @returns Mitigation strategies
   */
  private generateRiskMitigation(tech: TechnologyEntry, riskFactors: string[]): string[] {
    const mitigation: string[] = [];

    if (riskFactors.some(r => r.includes('learning curve'))) {
      mitigation.push('Invest in team training and consider starting with a pilot project');
    }

    if (riskFactors.some(r => r.includes('new technology'))) {
      mitigation.push('Monitor release notes closely and have fallback options ready');
    }

    if (riskFactors.some(r => r.includes('community support'))) {
      mitigation.push('Ensure internal expertise or consider commercial support options');
    }

    if (riskFactors.some(r => r.includes('complexity'))) {
      mitigation.push('Implement strong documentation practices and code review processes');
    }

    if (riskFactors.some(r => r.includes('costs'))) {
      mitigation.push('Budget for licensing and infrastructure costs, consider usage-based pricing');
    }

    if (riskFactors.some(r => r.includes('performance'))) {
      mitigation.push('Plan for performance optimization and consider hybrid approaches');
    }

    return mitigation;
  }

  /**
   * Generate final recommendation based on all analyses
   * @param technologies - Technologies analyzed
   * @param priorityAnalysis - Priority-based analysis
   * @param riskAssessment - Risk assessment
   * @returns Final recommendation
   */
  private generateFinalRecommendation(
    technologies: TechnologyEntry[], 
    priorityAnalysis: PriorityAnalysis, 
    riskAssessment: RiskAssessment
  ): FinalRecommendation {
    const topChoice = priorityAnalysis.topChoice;
    const risks = riskAssessment[topChoice.technology.name];

    let confidence: 'low' | 'medium' | 'high' = 'high';
    if (risks.level === 'high') confidence = 'low';
    else if (risks.level === 'medium') confidence = 'medium';

    const reasoning = [
      `${topChoice.technology.name} scores highest (${topChoice.score.toFixed(1)}) based on your priorities`,
      ...topChoice.explanation,
      `Risk level: ${risks.level}`
    ];

    const alternatives = priorityAnalysis.rankedTechnologies
      .slice(1, 3)
      .map(scored => ({
        technology: scored.technology,
        reason: `Alternative with ${scored.explanation[0]} - Score: ${scored.score.toFixed(1)}`
      }));

    return {
      primaryChoice: topChoice.technology,
      confidence,
      reasoning,
      alternatives,
      nextSteps: this.generateNextSteps(topChoice.technology, risks)
    };
  }

  /**
   * Generate next steps for the recommended technology
   * @param tech - Recommended technology
   * @param risks - Associated risks
   * @returns Next steps
   */
  private generateNextSteps(tech: TechnologyEntry, risks: TechnologyRisk): string[] {
    const steps: string[] = [];

    steps.push(`Research ${tech.name} documentation and best practices`);
    
    if (tech.learningCurve !== 'easy') {
      steps.push('Plan team training and skill development');
    }

    if (risks.level !== 'low') {
      steps.push('Create a proof of concept to validate the choice');
    }

    steps.push('Set up development environment and tooling');
    steps.push('Define project architecture and coding standards');

    if (tech.metrics.popularity >= 4) {
      steps.push('Join community forums and follow project updates');
    }

    return steps;
  }

  /**
   * Generate scenario-based recommendations from decision guidance
   * @param decisionGuidance - Decision guidance object
   * @returns Array of scenario-based recommendation strings
   */
  private generateScenarioRecommendations(decisionGuidance: DecisionGuidance): string[] {
    const recommendations: string[] = [];
    
    Object.entries(decisionGuidance.recommendations).forEach(([scenario, technology]) => {
      const scenarioInfo = decisionGuidance.scenarios.find(s => s.name === scenario);
      if (scenarioInfo) {
        recommendations.push(`For ${scenario.toLowerCase()}: ${technology.name} - ${scenarioInfo.description}`);
      }
    });

    return recommendations;
  }

  /**
   * Generate multi-dimensional comparison matrix
   * @param technologies - Technologies to compare
   * @returns Comparison matrix with scores across all dimensions
   */
  generateMultiDimensionalComparison(technologies: TechnologyEntry[]): MultiDimensionalComparison {
    const dimensions: ComparisonDimension[] = [
      'complexity',
      'performance', 
      'popularity',
      'cost',
      'learningCurve',
      'maturity'
    ];

    const matrix: ComparisonMatrix = {};
    
    // Initialize matrix
    technologies.forEach(tech => {
      matrix[tech.name] = {
        complexity: 0,
        performance: 0,
        popularity: 0,
        cost: 0,
        learningCurve: 0,
        maturity: 0
      };
      dimensions.forEach(dimension => {
        matrix[tech.name][dimension] = this.getDimensionScore(tech, dimension);
      });
    });

    // Generate contextual insights
    const insights = this.generateContextualInsights(technologies, matrix);
    
    // Generate decision guidance
    const decisionGuidance = this.generateDecisionGuidance(technologies, matrix);

    return {
      matrix,
      insights,
      decisionGuidance,
      dimensions
    };
  }

  /**
   * Get normalized score for a specific dimension
   * @param technology - Technology to score
   * @param dimension - Dimension to score
   * @returns Normalized score (1-5)
   */
  private getDimensionScore(technology: TechnologyEntry, dimension: ComparisonDimension): number {
    switch (dimension) {
      case 'complexity':
        return technology.metrics.complexity;
      case 'performance':
        return technology.metrics.performance;
      case 'popularity':
        return technology.metrics.popularity;
      case 'cost':
        return technology.metrics.cost;
      case 'learningCurve':
        const learningScores = { 'easy': 5, 'medium': 3, 'hard': 1 };
        return learningScores[technology.learningCurve];
      case 'maturity':
        const maturityScores = { 'new': 2, 'stable': 4, 'mature': 5 };
        return maturityScores[technology.maturity];
      default:
        return 3; // Default neutral score
    }
  }

  /**
   * Generate contextual insights based on use cases and priorities
   * @param technologies - Technologies being compared
   * @param matrix - Comparison matrix
   * @returns Array of contextual insights
   */
  private generateContextualInsights(technologies: TechnologyEntry[], matrix: ComparisonMatrix): string[] {
    const insights: string[] = [];

    // Performance vs Complexity insights
    const performanceLeader = this.findDimensionLeader(technologies, matrix, 'performance');
    const simplicityLeader = this.findDimensionLeader(technologies, matrix, 'complexity', true); // Lower complexity is better
    
    if (performanceLeader && simplicityLeader && performanceLeader !== simplicityLeader) {
      insights.push(`${performanceLeader.name} leads in performance while ${simplicityLeader.name} offers greater simplicity - consider your team's expertise level.`);
    }

    // Cost vs Features insights
    const costLeader = this.findDimensionLeader(technologies, matrix, 'cost');
    const popularityLeader = this.findDimensionLeader(technologies, matrix, 'popularity');
    
    if (costLeader && popularityLeader && costLeader !== popularityLeader) {
      insights.push(`${costLeader.name} is more cost-effective while ${popularityLeader.name} has stronger community support - balance budget vs ecosystem needs.`);
    }

    // Learning curve vs capability insights
    const easyToLearn = technologies.filter(t => t.learningCurve === 'easy');
    const powerfulOptions = technologies.filter(t => t.metrics.performance >= 4 || t.metrics.popularity >= 4);
    
    if (easyToLearn.length > 0 && powerfulOptions.length > 0) {
      const easy = easyToLearn[0];
      const powerful = powerfulOptions.find(p => !easyToLearn.includes(p));
      if (powerful) {
        insights.push(`${easy.name} offers faster onboarding while ${powerful.name} provides more advanced capabilities - consider project timeline and team growth.`);
      }
    }

    // Category-specific insights
    const categories = [...new Set(technologies.map(t => t.category))];
    if (categories.length === 1) {
      const category = categories[0];
      switch (category) {
        case 'api':
          insights.push('For APIs, consider client compatibility, documentation quality, and caching capabilities alongside performance metrics.');
          break;
        case 'frontend':
          insights.push('For frontend frameworks, evaluate bundle size, SEO capabilities, and developer tooling in addition to learning curve.');
          break;
        case 'cloud':
          insights.push('For cloud providers, factor in regional availability, compliance certifications, and integration with existing tools.');
          break;
        case 'database':
          insights.push('For databases, consider ACID compliance, horizontal scaling capabilities, and backup/recovery options.');
          break;
      }
    }

    return insights;
  }

  /**
   * Generate decision guidance based on different priority scenarios
   * @param technologies - Technologies being compared
   * @param matrix - Comparison matrix
   * @returns Decision guidance object
   */
  private generateDecisionGuidance(technologies: TechnologyEntry[], matrix: ComparisonMatrix): DecisionGuidance {
    const scenarios: DecisionScenario[] = [
      {
        name: 'Rapid Prototyping',
        priorities: ['learningCurve', 'complexity'],
        weights: { learningCurve: 0.6, complexity: 0.4 },
        description: 'Quick development with minimal learning overhead'
      },
      {
        name: 'Enterprise Production',
        priorities: ['maturity', 'popularity', 'performance'],
        weights: { maturity: 0.4, popularity: 0.3, performance: 0.3 },
        description: 'Stable, well-supported solution for critical systems'
      },
      {
        name: 'Startup/Budget-Conscious',
        priorities: ['cost', 'learningCurve', 'popularity'],
        weights: { cost: 0.5, learningCurve: 0.3, popularity: 0.2 },
        description: 'Cost-effective with good community support'
      },
      {
        name: 'High-Performance Requirements',
        priorities: ['performance', 'maturity'],
        weights: { performance: 0.7, maturity: 0.3 },
        description: 'Maximum performance for demanding applications'
      },
      {
        name: 'Team Learning & Growth',
        priorities: ['learningCurve', 'popularity', 'maturity'],
        weights: { learningCurve: 0.4, popularity: 0.3, maturity: 0.3 },
        description: 'Good for skill development with strong community'
      }
    ];

    const recommendations: { [scenario: string]: TechnologyEntry } = {};

    scenarios.forEach(scenario => {
      let bestTech: TechnologyEntry | null = null;
      let bestScore = -1;

      technologies.forEach(tech => {
        let score = 0;
        scenario.priorities.forEach(priority => {
          const dimensionScore = matrix[tech.name][priority];
          const weight = scenario.weights[priority] || (1 / scenario.priorities.length);
          score += dimensionScore * weight;
        });

        if (score > bestScore) {
          bestScore = score;
          bestTech = tech;
        }
      });

      if (bestTech) {
        recommendations[scenario.name] = bestTech;
      }
    });

    return {
      scenarios,
      recommendations
    };
  }

  /**
   * Find the technology that leads in a specific dimension
   * @param technologies - Technologies to compare
   * @param matrix - Comparison matrix
   * @param dimension - Dimension to find leader for
   * @param inverse - If true, lower scores are better
   * @returns Leading technology or null
   */
  private findDimensionLeader(
    technologies: TechnologyEntry[], 
    matrix: ComparisonMatrix, 
    dimension: ComparisonDimension,
    inverse: boolean = false
  ): TechnologyEntry | null {
    let leader: TechnologyEntry | null = null;
    let bestScore = inverse ? Infinity : -1;

    technologies.forEach(tech => {
      const score = matrix[tech.name][dimension];
      if (inverse ? score < bestScore : score > bestScore) {
        bestScore = score;
        leader = tech;
      }
    });

    return leader;
  }

  /**
   * Calculate similarity score between two technologies
   * @param tech1 - First technology
   * @param tech2 - Second technology
   * @returns Similarity score (0-1)
   */
  private calculateSimilarity(tech1: TechnologyEntry, tech2: TechnologyEntry): number {
    let score = 0;
    let factors = 0;

    // Category similarity (high weight)
    if (tech1.category === tech2.category) {
      score += 0.4;
    }
    factors += 0.4;

    // Metrics similarity
    const metricKeys: (keyof TechnologyEntry['metrics'])[] = ['complexity', 'performance', 'popularity', 'cost'];
    metricKeys.forEach(key => {
      const diff = Math.abs(tech1.metrics[key] - tech2.metrics[key]);
      const similarity = 1 - (diff / 4); // Normalize to 0-1
      score += similarity * 0.1;
      factors += 0.1;
    });

    // Learning curve similarity
    const learningOrder = { 'easy': 1, 'medium': 2, 'hard': 3 };
    const learningDiff = Math.abs(learningOrder[tech1.learningCurve] - learningOrder[tech2.learningCurve]);
    score += (1 - learningDiff / 2) * 0.1;
    factors += 0.1;

    // Maturity similarity
    const maturityOrder = { 'new': 1, 'stable': 2, 'mature': 3 };
    const maturityDiff = Math.abs(maturityOrder[tech1.maturity] - maturityOrder[tech2.maturity]);
    score += (1 - maturityDiff / 2) * 0.1;
    factors += 0.1;

    return score / factors;
  }
}

// Additional types for multi-dimensional comparison
export type ComparisonDimension = 'complexity' | 'performance' | 'popularity' | 'cost' | 'learningCurve' | 'maturity';

export interface ComparisonMatrix {
  [technologyName: string]: {
    [dimension in ComparisonDimension]: number;
  };
}

export interface DecisionScenario {
  name: string;
  priorities: ComparisonDimension[];
  weights: { [dimension in ComparisonDimension]?: number };
  description: string;
}

export interface DecisionGuidance {
  scenarios: DecisionScenario[];
  recommendations: { [scenario: string]: TechnologyEntry };
}

export interface MultiDimensionalComparison {
  matrix: ComparisonMatrix;
  insights: string[];
  decisionGuidance: DecisionGuidance;
  dimensions: ComparisonDimension[];
}

// Additional types for advanced recommendation system
export interface UserPriorities {
  performance: number;
  cost: number;
  learningCurve: number;
  popularity: number;
  maturity: number;
}

export interface ScoredTechnology {
  technology: TechnologyEntry;
  score: number;
  explanation: string[];
}

export interface PriorityAnalysis {
  rankedTechnologies: ScoredTechnology[];
  topChoice: ScoredTechnology;
  priorities: UserPriorities;
}

export interface DecisionOption {
  answer: string;
  condition: (tech: TechnologyEntry) => boolean;
  recommendations?: TechnologyEntry[];
  nextQuestion?: DecisionNode;
}

export interface DecisionNode {
  question: string;
  options: DecisionOption[];
}

export interface DecisionTree {
  root: DecisionNode;
}

export interface CategoryAnalysis {
  bestChoice: TechnologyEntry;
  alternatives: TechnologyEntry[];
  reasoning: string;
}

export type BestForAnalysis = { [category: string]: CategoryAnalysis };

export interface TechnologyRisk {
  level: 'low' | 'medium' | 'high';
  factors: string[];
  mitigation: string[];
}

export type RiskAssessment = { [techName: string]: TechnologyRisk };

export interface FinalRecommendation {
  primaryChoice: TechnologyEntry;
  confidence: 'low' | 'medium' | 'high';
  reasoning: string[];
  alternatives: { technology: TechnologyEntry; reason: string }[];
  nextSteps: string[];
}

export interface RecommendationAnalysis {
  decisionTree: DecisionTree;
  priorityAnalysis: PriorityAnalysis;
  bestForAnalysis: BestForAnalysis;
  riskAssessment: RiskAssessment;
  finalRecommendation: FinalRecommendation;
}