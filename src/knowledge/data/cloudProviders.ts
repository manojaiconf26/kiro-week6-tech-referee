import { TechnologyEntry } from '../../types';

/**
 * Cloud Provider knowledge base entries
 * Includes AWS, Google Cloud, Azure with comprehensive information
 */
export const cloudProviders: TechnologyEntry[] = [
  {
    name: 'AWS',
    aliases: ['amazon web services', 'amazon aws', 'aws cloud'],
    category: 'cloud',
    description: 'Comprehensive cloud computing platform offering over 200 services including compute, storage, databases, and AI/ML',
    pros: [
      'Largest market share and most mature cloud platform',
      'Extensive service catalog with 200+ services',
      'Global infrastructure with most availability zones',
      'Strong enterprise support and compliance certifications',
      'Largest community and extensive documentation',
      'Advanced security features and identity management',
      'Comprehensive monitoring and management tools',
      'Strong ecosystem of third-party integrations'
    ],
    cons: [
      'Complex pricing model can be difficult to predict',
      'Steep learning curve due to service breadth',
      'Can become expensive without proper optimization',
      'Vendor lock-in concerns with proprietary services',
      'UI/UX can be overwhelming for beginners',
      'Some services have regional limitations',
      'Support costs can be high for premium tiers'
    ],
    bestFor: [
      'Large enterprise applications with complex requirements',
      'Applications requiring global scale and availability',
      'Organizations with dedicated DevOps teams',
      'Workloads requiring extensive service integration',
      'Applications with strict compliance requirements',
      'Startups planning for rapid scaling',
      'Machine learning and AI-intensive applications'
    ],
    metrics: {
      complexity: 5,
      performance: 5,
      popularity: 5,
      cost: 3
    },
    learningCurve: 'hard',
    maturity: 'mature'
  },
  {
    name: 'Google Cloud',
    aliases: ['gcp', 'google cloud platform', 'google cloud services'],
    category: 'cloud',
    description: 'Cloud computing platform known for data analytics, machine learning, and Kubernetes-native services',
    pros: [
      'Excellent data analytics and machine learning services',
      'Strong Kubernetes support and container orchestration',
      'Competitive pricing with sustained use discounts',
      'Superior network performance and global infrastructure',
      'User-friendly interface and developer experience',
      'Strong integration with Google services and APIs',
      'Innovative services like BigQuery and Cloud Functions',
      'Commitment to open source and multi-cloud strategies'
    ],
    cons: [
      'Smaller market share and ecosystem compared to AWS',
      'Fewer enterprise features and compliance certifications',
      'Limited service breadth in some areas',
      'Less mature support and documentation',
      'Fewer third-party integrations available',
      'Some services still in beta or preview',
      'Enterprise sales and support less established'
    ],
    bestFor: [
      'Data-intensive applications and analytics workloads',
      'Machine learning and AI projects',
      'Kubernetes-native applications',
      'Startups and development teams prioritizing simplicity',
      'Applications requiring strong data processing capabilities',
      'Organizations already using Google Workspace',
      'Projects requiring cost-effective compute resources'
    ],
    metrics: {
      complexity: 3,
      performance: 5,
      popularity: 4,
      cost: 4
    },
    learningCurve: 'medium',
    maturity: 'stable'
  },
  {
    name: 'Azure',
    aliases: ['microsoft azure', 'azure cloud', 'microsoft cloud'],
    category: 'cloud',
    description: 'Microsoft\'s cloud platform with strong integration with Microsoft ecosystem and hybrid cloud capabilities',
    pros: [
      'Seamless integration with Microsoft products and services',
      'Strong hybrid cloud capabilities and on-premises integration',
      'Excellent enterprise support and compliance features',
      'Competitive pricing with Microsoft licensing benefits',
      'Strong Active Directory integration and identity management',
      'Good Windows and .NET application support',
      'Growing service catalog and rapid feature development',
      'Strong presence in enterprise and government sectors'
    ],
    cons: [
      'Smaller service catalog compared to AWS',
      'Less mature in some areas like machine learning',
      'Can be complex for non-Microsoft technology stacks',
      'Documentation and community resources less extensive',
      'Some services have limited regional availability',
      'Performance can vary across different service tiers',
      'Learning curve for teams not familiar with Microsoft ecosystem'
    ],
    bestFor: [
      'Organizations heavily invested in Microsoft ecosystem',
      'Enterprise applications requiring hybrid cloud deployment',
      'Windows-based applications and .NET workloads',
      'Organizations with existing Microsoft licensing agreements',
      'Applications requiring strong compliance and governance',
      'Businesses needing seamless Office 365 integration',
      'Government and regulated industry applications'
    ],
    metrics: {
      complexity: 4,
      performance: 4,
      popularity: 4,
      cost: 4
    },
    learningCurve: 'medium',
    maturity: 'stable'
  }
];