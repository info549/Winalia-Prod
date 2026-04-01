/**
 * Filter utility functions for admin panel
 */

export type FilterOperator = 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan' | 'between';

export interface FilterCondition<T> {
  field: keyof T;
  operator: FilterOperator;
  value: any;
}

/**
 * Apply a single filter condition to an item
 */
export function applyFilter<T>(item: T, condition: FilterCondition<T>): boolean {
  const fieldValue = item[condition.field];
  const { operator, value } = condition;

  switch (operator) {
    case 'equals':
      return fieldValue === value;
    
    case 'contains':
      return String(fieldValue).toLowerCase().includes(String(value).toLowerCase());
    
    case 'startsWith':
      return String(fieldValue).toLowerCase().startsWith(String(value).toLowerCase());
    
    case 'endsWith':
      return String(fieldValue).toLowerCase().endsWith(String(value).toLowerCase());
    
    case 'greaterThan':
      return Number(fieldValue) > Number(value);
    
    case 'lessThan':
      return Number(fieldValue) < Number(value);
    
    case 'between':
      if (!Array.isArray(value) || value.length !== 2) return false;
      return Number(fieldValue) >= Number(value[0]) && Number(fieldValue) <= Number(value[1]);
    
    default:
      return true;
  }
}

/**
 * Apply multiple filter conditions to an array of items
 */
export function applyFilters<T>(items: T[], conditions: FilterCondition<T>[]): T[] {
  return items.filter(item => 
    conditions.every(condition => applyFilter(item, condition))
  );
}

/**
 * Search across multiple fields
 */
export function searchItems<T>(
  items: T[],
  searchTerm: string,
  searchFields: (keyof T)[]
): T[] {
  if (!searchTerm.trim()) return items;

  const lowerSearchTerm = searchTerm.toLowerCase();
  
  return items.filter(item =>
    searchFields.some(field => {
      const value = item[field];
      return String(value).toLowerCase().includes(lowerSearchTerm);
    })
  );
}

/**
 * Sort items by a field
 */
export type SortDirection = 'asc' | 'desc';

export function sortItems<T>(
  items: T[],
  field: keyof T,
  direction: SortDirection = 'asc'
): T[] {
  return [...items].sort((a, b) => {
    const aValue = a[field];
    const bValue = b[field];

    if (aValue === bValue) return 0;

    const comparison = aValue < bValue ? -1 : 1;
    return direction === 'asc' ? comparison : -comparison;
  });
}

/**
 * Paginate items
 */
export interface PaginationResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export function paginateItems<T>(
  items: T[],
  page: number,
  pageSize: number
): PaginationResult<T> {
  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedItems = items.slice(startIndex, endIndex);

  return {
    items: paginatedItems,
    page,
    pageSize,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}

/**
 * Build filter query string for URLs
 */
export function buildFilterQuery(filters: Record<string, any>): string {
  const params = new URLSearchParams();
  
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      params.set(key, String(value));
    }
  });

  return params.toString();
}

/**
 * Parse filter query string from URLs
 */
export function parseFilterQuery(queryString: string): Record<string, string> {
  const params = new URLSearchParams(queryString);
  const filters: Record<string, string> = {};
  
  params.forEach((value, key) => {
    filters[key] = value;
  });

  return filters;
}