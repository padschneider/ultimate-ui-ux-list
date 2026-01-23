export type PropertyType = 'text' | 'number' | 'select' | 'multi-select' | 'date' | 'checkbox' | 'url';

export interface SelectOption {
  id: string;
  label: string;
  color: string;
}

export interface Property {
  id: string;
  name: string;
  type: PropertyType;
  options?: SelectOption[]; // For select and multi-select types
}

export interface DatabaseItem {
  id: string;
  name: string;
  content: string; // Rich text content (HTML)
  properties: Record<string, unknown>; // Property ID -> value
  createdAt: Date;
  updatedAt: Date;
}

export interface FilterCondition {
  propertyId: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'is_empty' | 'is_not_empty' | 'greater_than' | 'less_than';
  value: unknown;
}

export interface SortCondition {
  propertyId: string;
  direction: 'asc' | 'desc';
}

export interface GroupCondition {
  propertyId: string;
}

export interface DatabaseView {
  id: string;
  name: string;
  filters: FilterCondition[];
  sorts: SortCondition[];
  groupBy: GroupCondition | null;
  columnOrder: string[]; // Array of column IDs ('name' for name column, property IDs for others)
}

export interface Database {
  id: string;
  name: string;
  description: string;
  properties: Property[];
  items: DatabaseItem[];
  views: DatabaseView[];
  activeViewId: string;
  nameColumnLabel: string; // Label for the name column (default: 'Name')
  columnWidths: Record<string, number>; // Column ID -> width in pixels
  backupGistId: string | null; // GitHub Gist ID for automatic backups
}

export const PROPERTY_COLORS = [
  { name: 'Gray', value: 'bg-gray-100 text-gray-800' },
  { name: 'Red', value: 'bg-red-100 text-red-800' },
  { name: 'Orange', value: 'bg-orange-100 text-orange-800' },
  { name: 'Yellow', value: 'bg-yellow-100 text-yellow-800' },
  { name: 'Green', value: 'bg-green-100 text-green-800' },
  { name: 'Blue', value: 'bg-blue-100 text-blue-800' },
  { name: 'Purple', value: 'bg-purple-100 text-purple-800' },
  { name: 'Pink', value: 'bg-pink-100 text-pink-800' },
];
