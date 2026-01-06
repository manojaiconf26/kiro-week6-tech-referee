import { TechnologyEntry } from '../../types';

/**
 * Database Technology knowledge base entries
 * Includes MySQL, PostgreSQL, MongoDB, Redis with comprehensive information
 */
export const databaseTechnologies: TechnologyEntry[] = [
  {
    name: 'MySQL',
    aliases: ['mysql database', 'mysql db', 'my sql'],
    category: 'database',
    description: 'Popular open-source relational database management system known for reliability and ease of use',
    pros: [
      'Mature and stable with decades of development',
      'Large community and extensive documentation',
      'Easy to learn and use for beginners',
      'Good performance for read-heavy workloads',
      'Wide hosting support and cloud availability',
      'Strong ecosystem of tools and frameworks',
      'ACID compliance and transaction support',
      'Cost-effective with open-source licensing'
    ],
    cons: [
      'Limited support for complex queries compared to PostgreSQL',
      'Fewer advanced features than modern databases',
      'Can struggle with very large datasets',
      'Limited JSON and NoSQL capabilities',
      'Replication can be complex to set up',
      'Some storage engines have limitations',
      'Less extensible than PostgreSQL'
    ],
    bestFor: [
      'Web applications with standard CRUD operations',
      'Content management systems and blogs',
      'E-commerce platforms and small to medium businesses',
      'Applications requiring proven stability',
      'Projects with budget constraints',
      'Read-heavy applications with simple queries',
      'Legacy applications requiring MySQL compatibility'
    ],
    metrics: {
      complexity: 2,
      performance: 4,
      popularity: 5,
      cost: 5
    },
    learningCurve: 'easy',
    maturity: 'mature'
  },
  {
    name: 'PostgreSQL',
    aliases: ['postgres', 'postgresql db', 'postgres database'],
    category: 'database',
    description: 'Advanced open-source relational database with extensive features and strong standards compliance',
    pros: [
      'Advanced SQL features and standards compliance',
      'Excellent support for complex queries and analytics',
      'Strong ACID compliance and data integrity',
      'Extensible with custom functions and data types',
      'Good JSON and semi-structured data support',
      'Active development and regular feature updates',
      'Strong community and enterprise support',
      'Excellent performance for complex workloads'
    ],
    cons: [
      'Steeper learning curve than MySQL',
      'Can be resource-intensive for simple applications',
      'More complex configuration and tuning',
      'Smaller ecosystem compared to MySQL',
      'Can be overkill for simple web applications',
      'Requires more maintenance and monitoring',
      'Less widespread hosting support'
    ],
    bestFor: [
      'Complex applications with advanced query requirements',
      'Data analytics and reporting applications',
      'Applications requiring strong data integrity',
      'Geospatial applications with PostGIS',
      'Applications with complex business logic',
      'Enterprise applications with compliance requirements',
      'Applications requiring custom data types and functions'
    ],
    metrics: {
      complexity: 4,
      performance: 5,
      popularity: 4,
      cost: 5
    },
    learningCurve: 'medium',
    maturity: 'mature'
  },
  {
    name: 'MongoDB',
    aliases: ['mongo', 'mongodb database', 'mongo db'],
    category: 'database',
    description: 'Document-oriented NoSQL database designed for scalability and developer productivity',
    pros: [
      'Flexible schema design with JSON-like documents',
      'Excellent horizontal scaling capabilities',
      'Fast development with object-document mapping',
      'Strong aggregation framework for analytics',
      'Good performance for read and write operations',
      'Built-in replication and sharding',
      'Rich query language and indexing options',
      'Strong community and commercial support'
    ],
    cons: [
      'No ACID transactions across multiple documents (historically)',
      'Can consume more storage space than relational databases',
      'Learning curve for developers used to SQL',
      'Potential for inconsistent data without proper design',
      'Limited support for complex relationships',
      'Can be expensive at scale with MongoDB Atlas',
      'Memory usage can be high'
    ],
    bestFor: [
      'Applications with rapidly evolving schemas',
      'Content management and catalog systems',
      'Real-time analytics and logging applications',
      'IoT and sensor data collection',
      'Applications requiring horizontal scaling',
      'Rapid prototyping and agile development',
      'Applications with complex nested data structures'
    ],
    metrics: {
      complexity: 3,
      performance: 4,
      popularity: 4,
      cost: 3
    },
    learningCurve: 'medium',
    maturity: 'stable'
  },
  {
    name: 'Redis',
    aliases: ['redis database', 'redis cache', 'redis db'],
    category: 'database',
    description: 'In-memory data structure store used as database, cache, and message broker with high performance',
    pros: [
      'Extremely fast performance with in-memory storage',
      'Rich data structures (strings, hashes, lists, sets)',
      'Built-in pub/sub messaging capabilities',
      'Excellent for caching and session storage',
      'Simple to set up and use',
      'Good clustering and replication support',
      'Atomic operations and transaction support',
      'Active community and regular updates'
    ],
    cons: [
      'Limited by available RAM for data storage',
      'Data persistence options have trade-offs',
      'Not suitable as primary database for most applications',
      'Limited query capabilities compared to SQL databases',
      'Can be expensive for large datasets',
      'Single-threaded architecture can be limiting',
      'Requires careful memory management'
    ],
    bestFor: [
      'Caching layer for web applications',
      'Session storage and user data',
      'Real-time analytics and leaderboards',
      'Message queuing and pub/sub systems',
      'Rate limiting and API throttling',
      'Temporary data storage and processing',
      'High-performance applications requiring fast data access'
    ],
    metrics: {
      complexity: 2,
      performance: 5,
      popularity: 4,
      cost: 4
    },
    learningCurve: 'easy',
    maturity: 'stable'
  }
];