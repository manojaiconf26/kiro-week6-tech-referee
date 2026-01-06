import { TechnologyEntry } from '../../types';

/**
 * API Technologies knowledge base entries
 * Includes REST API, SOAP, GraphQL, gRPC with comprehensive information
 */
export const apiTechnologies: TechnologyEntry[] = [
  {
    name: 'REST API',
    aliases: ['rest', 'restful', 'restful api', 'representational state transfer'],
    category: 'api',
    description: 'Architectural style for designing networked applications using standard HTTP methods and stateless communication',
    pros: [
      'Simple and intuitive to understand and implement',
      'Uses standard HTTP methods (GET, POST, PUT, DELETE)',
      'Stateless architecture improves scalability',
      'Wide browser and tool support',
      'Cacheable responses improve performance',
      'Language and platform agnostic',
      'Good separation between client and server'
    ],
    cons: [
      'Over-fetching and under-fetching of data',
      'Multiple round trips may be needed for complex data',
      'Limited real-time capabilities without additional protocols',
      'No built-in schema validation',
      'Can become chatty with many small requests',
      'Versioning can be challenging',
      'No standardized error handling format'
    ],
    bestFor: [
      'CRUD operations and resource-based APIs',
      'Public APIs with broad client compatibility',
      'Microservices architecture',
      'Web applications with standard data operations',
      'APIs that need to be easily cacheable',
      'Simple mobile app backends',
      'Integration with existing HTTP infrastructure'
    ],
    metrics: {
      complexity: 2,
      performance: 3,
      popularity: 5,
      cost: 5
    },
    learningCurve: 'easy',
    maturity: 'mature'
  },
  {
    name: 'SOAP',
    aliases: ['soap api', 'simple object access protocol', 'web services'],
    category: 'api',
    description: 'Protocol for exchanging structured information using XML with built-in error handling and security features',
    pros: [
      'Built-in error handling with standardized fault messages',
      'Strong typing and schema validation with WSDL',
      'Comprehensive security features (WS-Security)',
      'Transaction support (WS-AtomicTransaction)',
      'Protocol independence (HTTP, SMTP, TCP)',
      'Mature tooling and enterprise support',
      'Reliable messaging capabilities'
    ],
    cons: [
      'Verbose XML format increases bandwidth usage',
      'Complex to implement and debug',
      'Poor performance compared to modern alternatives',
      'Limited browser support without additional libraries',
      'Steep learning curve',
      'Heavyweight for simple operations',
      'Less flexible than modern API styles'
    ],
    bestFor: [
      'Enterprise applications requiring high security',
      'Financial services and banking systems',
      'Legacy system integration',
      'Applications requiring ACID transactions',
      'Environments with strict compliance requirements',
      'B2B integrations with formal contracts',
      'Systems requiring reliable messaging'
    ],
    metrics: {
      complexity: 5,
      performance: 2,
      popularity: 2,
      cost: 3
    },
    learningCurve: 'hard',
    maturity: 'mature'
  },
  {
    name: 'GraphQL',
    aliases: ['graphql api', 'graph query language'],
    category: 'api',
    description: 'Query language and runtime for APIs that allows clients to request exactly the data they need',
    pros: [
      'Single endpoint for all data operations',
      'Clients can request exactly the data they need',
      'Strong type system with schema definition',
      'Real-time subscriptions support',
      'Excellent developer tools and introspection',
      'Reduces over-fetching and under-fetching',
      'Self-documenting with schema'
    ],
    cons: [
      'Steeper learning curve than REST',
      'Caching is more complex than REST',
      'Query complexity can impact server performance',
      'File uploads require additional handling',
      'Less mature ecosystem compared to REST',
      'Potential for expensive queries without proper limits',
      'HTTP status codes less meaningful'
    ],
    bestFor: [
      'Applications with diverse client needs (web, mobile, desktop)',
      'Complex data relationships and nested queries',
      'Real-time applications requiring subscriptions',
      'Rapid frontend development with changing requirements',
      'APIs serving multiple different client applications',
      'Applications requiring precise data fetching',
      'Developer-focused APIs with strong tooling needs'
    ],
    metrics: {
      complexity: 4,
      performance: 4,
      popularity: 4,
      cost: 4
    },
    learningCurve: 'medium',
    maturity: 'stable'
  },
  {
    name: 'gRPC',
    aliases: ['grpc', 'google rpc', 'remote procedure call'],
    category: 'api',
    description: 'High-performance RPC framework using Protocol Buffers for serialization and HTTP/2 for transport',
    pros: [
      'High performance with binary serialization',
      'Built-in code generation for multiple languages',
      'Streaming support (client, server, bidirectional)',
      'Strong typing with Protocol Buffers',
      'HTTP/2 multiplexing and compression',
      'Built-in authentication and load balancing',
      'Excellent for microservices communication'
    ],
    cons: [
      'Limited browser support (requires grpc-web)',
      'Binary format is not human-readable',
      'Steeper learning curve than REST',
      'Less tooling and debugging support',
      'Protocol Buffers schema evolution can be tricky',
      'Not suitable for simple CRUD operations',
      'Firewall and proxy compatibility issues'
    ],
    bestFor: [
      'High-performance microservices communication',
      'Real-time applications requiring low latency',
      'Internal APIs between backend services',
      'Applications requiring streaming data',
      'Polyglot environments with multiple languages',
      'IoT and mobile applications with bandwidth constraints',
      'Systems requiring strong typing and code generation'
    ],
    metrics: {
      complexity: 4,
      performance: 5,
      popularity: 3,
      cost: 4
    },
    learningCurve: 'hard',
    maturity: 'stable'
  }
];