import { ComparisonResult, ComparisonError, TechnologyComparison, OutputFormat, ViewOptions } from '../types';

/**
 * OutputFormatter class for presenting comparison results in user-friendly format
 * Handles structured output with visual elements and clear sections
 * Supports multiple output formats: detailed, summary, table, and console-friendly
 */
export class OutputFormatter {
  /**
   * Format a comparison result for console display
   * @param result - Comparison result to format
   * @param options - View options for formatting
   * @returns Formatted string for display
   */
  formatComparison(result: ComparisonResult, options: ViewOptions = { format: 'detailed' }): string {
    switch (options.format) {
      case 'summary':
        return this.formatSummaryView(result, options);
      case 'table':
        return this.formatTableView(result, options);
      case 'console':
        return this.formatConsoleView(result, options);
      case 'detailed':
      default:
        return this.formatDetailedView(result, options);
    }
  }

  /**
   * Format an error message for user display
   * @param error - Comparison error to format
   * @returns Formatted error message
   */
  formatError(error: ComparisonError): string {
    const errorEmoji = error.type === 'unknown_technology' ? '❓' : 
                      error.type === 'invalid_query' ? '⚠️' : '❌';
    
    let output = `${errorEmoji} ${error.message}\n`;
    
    if (error.suggestions && error.suggestions.length > 0) {
      output += '\n💡 Suggestions:\n';
      error.suggestions.forEach(suggestion => {
        output += `  • ${suggestion}\n`;
      });
    }
    
    return output.trim();
  }

  /**
   * Format detailed view (original comprehensive format)
   */
  private formatDetailedView(result: ComparisonResult, options: ViewOptions): string {
    const sections: string[] = [];

    // Header section
    sections.push(this.formatHeader(result));
    
    // Individual technology sections
    sections.push(this.formatTechnologies(result.comparisons));
    
    // Comparison matrix
    if (options.includeMetrics !== false) {
      sections.push(this.formatComparisonMatrix(result.comparisons));
    }
    
    // Trade-offs section
    sections.push(this.formatTradeOffs(result.tradeOffs));
    
    // Recommendations section
    if (options.includeRecommendations !== false) {
      sections.push(this.formatRecommendations(result.recommendations));
    }
    
    // Summary section
    sections.push(this.formatSummary(result.summary));

    return sections.join('\n\n');
  }

  /**
   * Format summary view (condensed information)
   */
  private formatSummaryView(result: ComparisonResult, options: ViewOptions): string {
    const techNames = result.comparisons.map(c => c.technology.name).join(' vs ');
    const sections: string[] = [];

    // Compact header
    sections.push(`🔍 ${techNames}`);
    
    // Quick comparison
    const quickComparison = result.comparisons.map(comp => {
      const tech = comp.technology;
      return `${tech.name}: ${tech.description.split('.')[0]}`;
    }).join('\n');
    
    sections.push(quickComparison);
    
    // Key trade-offs (first 3)
    if (result.tradeOffs.length > 0) {
      sections.push(`⚖️  Key Trade-offs:\n${result.tradeOffs.slice(0, 3).map(t => `• ${t}`).join('\n')}`);
    }
    
    // Top recommendation
    if (result.recommendations.length > 0) {
      sections.push(`💡 ${result.recommendations[0]}`);
    }
    
    // Summary
    sections.push(`📝 ${result.summary}`);

    return sections.join('\n\n');
  }

  /**
   * Format table view (focused on metrics comparison)
   */
  private formatTableView(result: ComparisonResult, options: ViewOptions): string {
    const sections: string[] = [];
    const techNames = result.comparisons.map(c => c.technology.name).join(' vs ');
    
    // Simple header
    sections.push(`${techNames} - Comparison Table`);
    sections.push('='.repeat(Math.min(techNames.length + 20, options.maxWidth || 80)));
    
    // Main comparison table
    sections.push(this.formatComparisonMatrix(result.comparisons));
    
    // Compact pros/cons table
    sections.push(this.formatProsConsTable(result.comparisons));
    
    // Summary
    sections.push(`Summary: ${result.summary}`);

    return sections.join('\n\n');
  }

  /**
   * Format console-friendly view (optimized for terminal display)
   */
  private formatConsoleView(result: ComparisonResult, options: ViewOptions): string {
    const maxWidth = options.maxWidth || 80;
    const sections: string[] = [];
    const techNames = result.comparisons.map(c => c.technology.name).join(' vs ');
    
    // Console header with border
    const headerText = ` ${techNames} `;
    const padding = Math.max(0, Math.floor((maxWidth - headerText.length) / 2));
    const border = '═'.repeat(maxWidth);
    
    sections.push(border);
    sections.push('═'.repeat(padding) + headerText + '═'.repeat(maxWidth - padding - headerText.length));
    sections.push(border);
    
    // Side-by-side comparison for 2 technologies
    if (result.comparisons.length === 2) {
      sections.push(this.formatSideBySideComparison(result.comparisons, maxWidth));
    } else {
      // Compact list for multiple technologies
      sections.push(this.formatCompactList(result.comparisons));
    }
    
    // Console-friendly trade-offs
    if (result.tradeOffs.length > 0) {
      sections.push(`\n${'─'.repeat(maxWidth)}`);
      sections.push('TRADE-OFFS:');
      result.tradeOffs.forEach((tradeOff, index) => {
        sections.push(`${index + 1}. ${this.wrapText(tradeOff, maxWidth - 3)}`);
      });
    }
    
    // Bottom summary
    sections.push(`\n${'─'.repeat(maxWidth)}`);
    sections.push(`SUMMARY: ${this.wrapText(result.summary, maxWidth - 9)}`);
    sections.push('─'.repeat(maxWidth));

    return sections.join('\n');
  }

  /**
   * Format pros/cons as a compact table
   */
  private formatProsConsTable(comparisons: TechnologyComparison[]): string {
    if (comparisons.length === 0) return '';
    
    const headers = ['Technology', 'Top Strength', 'Main Weakness'];
    const rows: string[][] = [headers];
    
    comparisons.forEach(comp => {
      rows.push([
        comp.technology.name,
        comp.strengths[0] || 'N/A',
        comp.weaknesses[0] || 'N/A'
      ]);
    });
    
    return `Strengths & Weaknesses\n${'-'.repeat(22)}\n${this.createTable(rows)}`;
  }

  /**
   * Format side-by-side comparison for console view
   */
  private formatSideBySideComparison(comparisons: TechnologyComparison[], maxWidth: number): string {
    if (comparisons.length !== 2) return this.formatCompactList(comparisons);
    
    const colWidth = Math.floor((maxWidth - 3) / 2); // Account for separator
    const [tech1, tech2] = comparisons;
    
    const sections: string[] = [];
    
    // Technology names
    const name1 = this.centerText(tech1.technology.name, colWidth);
    const name2 = this.centerText(tech2.technology.name, colWidth);
    sections.push(`${name1} │ ${name2}`);
    sections.push(`${'─'.repeat(colWidth)} │ ${'─'.repeat(colWidth)}`);
    
    // Descriptions
    const desc1 = this.wrapText(tech1.technology.description, colWidth);
    const desc2 = this.wrapText(tech2.technology.description, colWidth);
    const maxLines = Math.max(desc1.split('\n').length, desc2.split('\n').length);
    
    for (let i = 0; i < maxLines; i++) {
      const line1 = (desc1.split('\n')[i] || '').padEnd(colWidth);
      const line2 = (desc2.split('\n')[i] || '').padEnd(colWidth);
      sections.push(`${line1} │ ${line2}`);
    }
    
    // Metrics comparison
    sections.push(`${'─'.repeat(colWidth)} │ ${'─'.repeat(colWidth)}`);
    sections.push(`${this.centerText('METRICS', colWidth)} │ ${this.centerText('METRICS', colWidth)}`);
    
    const metrics = ['complexity', 'performance', 'popularity', 'cost'] as const;
    metrics.forEach(metric => {
      const val1 = `${metric}: ${tech1.technology.metrics[metric]}/5`;
      const val2 = `${metric}: ${tech2.technology.metrics[metric]}/5`;
      sections.push(`${val1.padEnd(colWidth)} │ ${val2.padEnd(colWidth)}`);
    });
    
    return sections.join('\n');
  }

  /**
   * Format compact list for multiple technologies
   */
  private formatCompactList(comparisons: TechnologyComparison[]): string {
    return comparisons.map((comp, index) => {
      const tech = comp.technology;
      const metrics = `Complexity: ${tech.metrics.complexity}/5, Performance: ${tech.metrics.performance}/5`;
      return `${index + 1}. ${tech.name}\n   ${tech.description}\n   ${metrics}\n   ✓ ${comp.strengths[0] || 'N/A'}\n   ✗ ${comp.weaknesses[0] || 'N/A'}`;
    }).join('\n\n');
  }

  /**
   * Wrap text to specified width
   */
  private wrapText(text: string, width: number): string {
    if (text.length <= width) return text;
    
    const words = text.split(' ');
    const lines: string[] = [];
    let currentLine = '';
    
    words.forEach(word => {
      if ((currentLine + word).length <= width) {
        currentLine += (currentLine ? ' ' : '') + word;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    });
    
    if (currentLine) lines.push(currentLine);
    return lines.join('\n');
  }

  /**
   * Center text within specified width
   */
  private centerText(text: string, width: number): string {
    if (text.length >= width) return text.substring(0, width);
    const padding = Math.floor((width - text.length) / 2);
    return ' '.repeat(padding) + text + ' '.repeat(width - padding - text.length);
  }

  /**
   * Format the header section
   */
  private formatHeader(result: ComparisonResult): string {
    const techNames = result.comparisons.map(c => c.technology.name).join(' vs ');
    return `🔍 Comparison: ${techNames}\n${'='.repeat(50)}`;
  }

  /**
   * Format individual technology sections
   */
  private formatTechnologies(comparisons: TechnologyComparison[]): string {
    return comparisons.map(comp => {
      const tech = comp.technology;
      let section = `📋 ${tech.name}\n`;
      section += `${'-'.repeat(tech.name.length + 3)}\n`;
      section += `${tech.description}\n\n`;
      
      // Pros section
      section += `✅ Strengths:\n`;
      comp.strengths.forEach(strength => {
        section += `  • ${strength}\n`;
      });
      
      // Cons section
      section += `\n❌ Weaknesses:\n`;
      comp.weaknesses.forEach(weakness => {
        section += `  • ${weakness}\n`;
      });
      
      // Best for section
      section += `\n🎯 Best For:\n`;
      comp.recommendedFor.forEach(useCase => {
        section += `  • ${useCase}\n`;
      });
      
      return section;
    }).join('\n');
  }

  /**
   * Format comparison matrix with metrics
   */
  private formatComparisonMatrix(comparisons: TechnologyComparison[]): string {
    if (comparisons.length < 2) return '';
    
    const headers = ['Technology', 'Complexity', 'Performance', 'Popularity', 'Cost', 'Learning', 'Maturity'];
    const rows: string[][] = [headers];
    
    comparisons.forEach(comp => {
      const tech = comp.technology;
      rows.push([
        tech.name,
        this.formatMetricValue(tech.metrics.complexity, 'complexity'),
        this.formatMetricValue(tech.metrics.performance, 'performance'),
        this.formatMetricValue(tech.metrics.popularity, 'popularity'),
        this.formatMetricValue(tech.metrics.cost, 'cost'),
        tech.learningCurve,
        tech.maturity
      ]);
    });
    
    return `📊 Comparison Matrix\n${'-'.repeat(18)}\n${this.createTable(rows)}`;
  }

  /**
   * Format trade-offs section
   */
  private formatTradeOffs(tradeOffs: string[]): string {
    if (tradeOffs.length === 0) return '';
    
    let section = `⚖️  Trade-offs\n${'-'.repeat(11)}\n`;
    tradeOffs.forEach(tradeOff => {
      section += `• ${tradeOff}\n`;
    });
    
    return section;
  }

  /**
   * Format recommendations section
   */
  private formatRecommendations(recommendations: string[]): string {
    if (recommendations.length === 0) return '';
    
    let section = `💡 Recommendations\n${'-'.repeat(17)}\n`;
    recommendations.forEach(recommendation => {
      section += `• ${recommendation}\n`;
    });
    
    return section;
  }

  /**
   * Format summary section
   */
  private formatSummary(summary: string): string {
    return `📝 Summary\n${'-'.repeat(9)}\n${summary}`;
  }

  /**
   * Format metric values with visual indicators
   */
  private formatMetricValue(value: number, type: string): string {
    const stars = '★'.repeat(value) + '☆'.repeat(5 - value);
    return `${stars} (${value}/5)`;
  }

  /**
   * Create a formatted table for comparison matrix
   * @param data - Data to display in table format
   * @returns Formatted table string
   */
  private createTable(data: string[][]): string {
    if (data.length === 0) return '';
    
    // Calculate column widths
    const colWidths = data[0].map((_, colIndex) => 
      Math.max(...data.map(row => row[colIndex]?.length || 0))
    );
    
    // Create separator line
    const separator = '+' + colWidths.map(width => '-'.repeat(width + 2)).join('+') + '+';
    
    // Format rows
    const formattedRows = data.map((row, rowIndex) => {
      const formattedRow = '|' + row.map((cell, colIndex) => 
        ` ${cell.padEnd(colWidths[colIndex])} `
      ).join('|') + '|';
      
      // Add separator after header
      if (rowIndex === 0) {
        return separator + '\n' + formattedRow + '\n' + separator;
      }
      
      return formattedRow;
    });
    
    return formattedRows.join('\n') + '\n' + separator;
  }
}