/**
 * Category Severity Configuration
 * Maps support ticket categories to their default priority levels
 */

export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TicketCategory = 'technical' | 'billing' | 'account' | 'general' | 'feature_request' | 'bug_report';

export interface CategorySeverityConfig {
  category: TicketCategory;
  defaultPriority: TicketPriority;
  description: string;
  keywords?: string[];
  autoEscalate?: boolean;
}

export const categorySeverityMap: Record<TicketCategory, CategorySeverityConfig> = {
  technical: {
    category: 'technical',
    defaultPriority: 'high',
    description: 'Technical issues and system errors',
    keywords: ['error', 'crash', 'not working', 'broken', 'failed'],
    autoEscalate: true,
  },
  billing: {
    category: 'billing',
    defaultPriority: 'high',
    description: 'Payment and billing inquiries',
    keywords: ['payment', 'charge', 'refund', 'invoice', 'subscription'],
    autoEscalate: true,
  },
  account: {
    category: 'account',
    defaultPriority: 'medium',
    description: 'Account access and settings',
    keywords: ['login', 'password', 'access', 'locked', 'reset'],
    autoEscalate: false,
  },
  bug_report: {
    category: 'bug_report',
    defaultPriority: 'high',
    description: 'Software bugs and defects',
    keywords: ['bug', 'glitch', 'issue', 'problem', 'malfunction'],
    autoEscalate: true,
  },
  feature_request: {
    category: 'feature_request',
    defaultPriority: 'low',
    description: 'Feature suggestions and improvements',
    keywords: ['feature', 'suggestion', 'improvement', 'enhancement', 'request'],
    autoEscalate: false,
  },
  general: {
    category: 'general',
    defaultPriority: 'medium',
    description: 'General inquiries and questions',
    keywords: ['question', 'help', 'how to', 'information'],
    autoEscalate: false,
  },
};

/**
 * Get default priority for a category
 */
export function getPriorityForCategory(category: TicketCategory): TicketPriority {
  return categorySeverityMap[category]?.defaultPriority || 'medium';
}

/**
 * Determine priority based on category and message content
 */
export function determinePriority(
  category: TicketCategory,
  message?: string
): TicketPriority {
  const config = categorySeverityMap[category];
  if (!config) return 'medium';

  let priority = config.defaultPriority;

  // Check for urgent keywords in message
  if (message) {
    const urgentKeywords = ['urgent', 'critical', 'emergency', 'asap', 'immediately', 'down', 'outage'];
    const lowerMessage = message.toLowerCase();
    
    if (urgentKeywords.some(keyword => lowerMessage.includes(keyword))) {
      priority = 'urgent';
    }
  }

  return priority;
}

/**
 * Check if category should auto-escalate
 */
export function shouldAutoEscalate(category: TicketCategory): boolean {
  return categorySeverityMap[category]?.autoEscalate || false;
}

/**
 * Get all categories with their severity info
 */
export function getAllCategorySeverities(): CategorySeverityConfig[] {
  return Object.values(categorySeverityMap);
}

/**
 * Priority level definitions with colors and weights
 */
export const priorityLevels = {
  low: {
    label: 'Low',
    weight: 1,
    color: 'text-gray-600 dark:text-gray-400',
    bg: 'bg-gray-100 dark:bg-gray-500/20',
    border: 'border-gray-200 dark:border-gray-800',
  },
  medium: {
    label: 'Medium',
    weight: 2,
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-100 dark:bg-blue-500/20',
    border: 'border-blue-200 dark:border-blue-800',
  },
  high: {
    label: 'High',
    weight: 3,
    color: 'text-orange-600 dark:text-orange-400',
    bg: 'bg-orange-100 dark:bg-orange-500/20',
    border: 'border-orange-200 dark:border-orange-800',
  },
  urgent: {
    label: 'Urgent',
    weight: 4,
    color: 'text-error-600 dark:text-error-400',
    bg: 'bg-error-100 dark:bg-error-500/20',
    border: 'border-error-200 dark:border-error-800',
  },
} as const;