import { TechnologyEntry } from '../../types';

/**
 * Frontend Framework knowledge base entries
 * Includes React, Angular, Vue, Svelte with comprehensive information
 */
export const frontendFrameworks: TechnologyEntry[] = [
  {
    name: 'React',
    aliases: ['reactjs', 'react.js', 'react js'],
    category: 'frontend',
    description: 'JavaScript library for building user interfaces with a component-based architecture and virtual DOM',
    pros: [
      'Large and active community with extensive ecosystem',
      'Virtual DOM provides excellent performance',
      'Component-based architecture promotes reusability',
      'Unidirectional data flow makes debugging easier',
      'Excellent developer tools and debugging support',
      'Strong job market and industry adoption',
      'Flexible - can be used for web, mobile (React Native), and desktop',
      'Backed by Meta (Facebook) with long-term support'
    ],
    cons: [
      'Steep learning curve for beginners',
      'Requires additional libraries for complete functionality',
      'Fast-paced development can lead to frequent breaking changes',
      'JSX syntax may be confusing initially',
      'Large bundle size for simple applications',
      'State management can become complex in large apps',
      'SEO challenges without server-side rendering'
    ],
    bestFor: [
      'Large-scale applications with complex user interfaces',
      'Single-page applications (SPAs)',
      'Applications requiring high performance and interactivity',
      'Projects with experienced development teams',
      'Applications that need to scale across web and mobile',
      'Enterprise applications with long-term maintenance needs',
      'Projects requiring extensive third-party integrations'
    ],
    metrics: {
      complexity: 4,
      performance: 4,
      popularity: 5,
      cost: 5
    },
    learningCurve: 'medium',
    maturity: 'mature'
  },
  {
    name: 'Angular',
    aliases: ['angularjs', 'angular 2+', 'angular framework'],
    category: 'frontend',
    description: 'Full-featured TypeScript framework for building scalable web applications with comprehensive tooling',
    pros: [
      'Complete framework with everything included out-of-the-box',
      'Strong TypeScript support and type safety',
      'Powerful CLI for scaffolding and development',
      'Comprehensive testing utilities built-in',
      'Excellent for large enterprise applications',
      'Strong opinionated architecture promotes consistency',
      'Built-in dependency injection system',
      'Backed by Google with regular release schedule'
    ],
    cons: [
      'Steep learning curve and complex concepts',
      'Verbose syntax and boilerplate code',
      'Large bundle size even for small applications',
      'Frequent major version updates with breaking changes',
      'Over-engineered for simple applications',
      'Limited flexibility compared to libraries like React',
      'Performance can suffer with poor implementation'
    ],
    bestFor: [
      'Large enterprise applications with complex requirements',
      'Teams that prefer opinionated, structured approaches',
      'Applications requiring comprehensive testing',
      'Projects with long development cycles',
      'Teams with strong TypeScript experience',
      'Applications requiring robust form handling',
      'Projects needing consistent architecture across teams'
    ],
    metrics: {
      complexity: 5,
      performance: 3,
      popularity: 4,
      cost: 5
    },
    learningCurve: 'hard',
    maturity: 'mature'
  },
  {
    name: 'Vue.js',
    aliases: ['vue', 'vuejs', 'vue js'],
    category: 'frontend',
    description: 'Progressive JavaScript framework that is approachable for beginners yet powerful for complex applications',
    pros: [
      'Gentle learning curve and beginner-friendly',
      'Excellent documentation and learning resources',
      'Progressive adoption - can be used incrementally',
      'Small bundle size and good performance',
      'Template syntax is familiar to HTML developers',
      'Strong ecosystem with official supporting libraries',
      'Good balance between flexibility and structure',
      'Excellent developer experience with Vue DevTools'
    ],
    cons: [
      'Smaller community compared to React and Angular',
      'Less job market demand than React',
      'Fewer third-party components and libraries',
      'Limited resources for complex enterprise patterns',
      'Less corporate backing compared to competitors',
      'TypeScript support improving but not as mature',
      'Potential for inconsistent code styles in teams'
    ],
    bestFor: [
      'Small to medium-sized applications',
      'Rapid prototyping and MVP development',
      'Teams with mixed experience levels',
      'Projects requiring quick time-to-market',
      'Applications that need to integrate with existing projects',
      'Developers transitioning from jQuery or vanilla JS',
      'Projects prioritizing developer happiness and productivity'
    ],
    metrics: {
      complexity: 2,
      performance: 4,
      popularity: 4,
      cost: 5
    },
    learningCurve: 'easy',
    maturity: 'stable'
  },
  {
    name: 'Svelte',
    aliases: ['sveltejs', 'svelte js', 'sveltekit'],
    category: 'frontend',
    description: 'Compile-time framework that generates vanilla JavaScript, eliminating the need for a virtual DOM',
    pros: [
      'No virtual DOM overhead - compiles to vanilla JavaScript',
      'Smallest bundle sizes among major frameworks',
      'Excellent performance out of the box',
      'Simple and intuitive syntax',
      'Built-in state management without external libraries',
      'Great developer experience with minimal boilerplate',
      'Innovative approach to reactivity',
      'Growing ecosystem with SvelteKit for full-stack development'
    ],
    cons: [
      'Smaller community and ecosystem',
      'Limited job market opportunities',
      'Fewer learning resources and tutorials',
      'Less mature tooling compared to established frameworks',
      'Smaller selection of third-party components',
      'Relatively new with less battle-testing in production',
      'Limited enterprise adoption and support'
    ],
    bestFor: [
      'Performance-critical applications',
      'Small to medium-sized projects',
      'Developers who prefer minimal abstractions',
      'Applications with strict bundle size requirements',
      'Projects where developer productivity is prioritized',
      'Experimental or innovative projects',
      'Applications requiring smooth animations and interactions'
    ],
    metrics: {
      complexity: 2,
      performance: 5,
      popularity: 3,
      cost: 5
    },
    learningCurve: 'easy',
    maturity: 'stable'
  }
];