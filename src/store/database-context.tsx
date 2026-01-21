import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Database, DatabaseItem, Property, PropertyType, FilterCondition, SortCondition, GroupCondition, SelectOption } from '@/types/database';
import { PROPERTY_COLORS } from '@/types/database';
import { createImportedDatabase } from '@/data/imported-database';

interface DatabaseContextType {
  database: Database;
  // Item operations
  addItem: (name?: string) => DatabaseItem;
  updateItem: (id: string, updates: Partial<DatabaseItem>) => void;
  deleteItem: (id: string) => void;
  updateItemProperty: (itemId: string, propertyId: string, value: unknown) => void;
  // Property operations
  addProperty: (name: string, type: PropertyType) => Property;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  addSelectOption: (propertyId: string, label: string) => void;
  removeSelectOption: (propertyId: string, optionId: string) => void;
  // View operations
  setFilters: (filters: FilterCondition[]) => void;
  addFilter: (filter: FilterCondition) => void;
  removeFilter: (index: number) => void;
  setSorts: (sorts: SortCondition[]) => void;
  addSort: (sort: SortCondition) => void;
  removeSort: (index: number) => void;
  setGroupBy: (group: GroupCondition | null) => void;
  // Computed
  getFilteredAndSortedItems: () => DatabaseItem[];
  getGroupedItems: () => Map<string, DatabaseItem[]>;
}

const DatabaseContext = createContext<DatabaseContextType | null>(null);

const createInitialDatabase = (): Database => {
  return createImportedDatabase();
};

export function DatabaseProvider({ children }: { children: ReactNode }) {
  const [database, setDatabase] = useState<Database>(createInitialDatabase);

  const addItem = useCallback((name = 'Untitled') => {
    const newItem: DatabaseItem = {
      id: uuidv4(),
      name,
      content: '',
      properties: {},
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setDatabase(prev => ({
      ...prev,
      items: [...prev.items, newItem],
    }));
    return newItem;
  }, []);

  const updateItem = useCallback((id: string, updates: Partial<DatabaseItem>) => {
    setDatabase(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === id ? { ...item, ...updates, updatedAt: new Date() } : item
      ),
    }));
  }, []);

  const deleteItem = useCallback((id: string) => {
    setDatabase(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id),
    }));
  }, []);

  const updateItemProperty = useCallback((itemId: string, propertyId: string, value: unknown) => {
    setDatabase(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === itemId
          ? {
              ...item,
              properties: { ...item.properties, [propertyId]: value },
              updatedAt: new Date(),
            }
          : item
      ),
    }));
  }, []);

  const addProperty = useCallback((name: string, type: PropertyType) => {
    const newProperty: Property = {
      id: uuidv4(),
      name,
      type,
      options: type === 'select' || type === 'multi-select' ? [] : undefined,
    };
    setDatabase(prev => ({
      ...prev,
      properties: [...prev.properties, newProperty],
    }));
    return newProperty;
  }, []);

  const updateProperty = useCallback((id: string, updates: Partial<Property>) => {
    setDatabase(prev => ({
      ...prev,
      properties: prev.properties.map(prop =>
        prop.id === id ? { ...prop, ...updates } : prop
      ),
    }));
  }, []);

  const deleteProperty = useCallback((id: string) => {
    setDatabase(prev => ({
      ...prev,
      properties: prev.properties.filter(prop => prop.id !== id),
      items: prev.items.map(item => {
        const { [id]: _, ...restProperties } = item.properties;
        return { ...item, properties: restProperties };
      }),
      filters: prev.filters.filter(f => f.propertyId !== id),
      sorts: prev.sorts.filter(s => s.propertyId !== id),
      groupBy: prev.groupBy?.propertyId === id ? null : prev.groupBy,
    }));
  }, []);

  const addSelectOption = useCallback((propertyId: string, label: string) => {
    const newOption: SelectOption = {
      id: uuidv4(),
      label,
      color: PROPERTY_COLORS[Math.floor(Math.random() * PROPERTY_COLORS.length)].value,
    };
    setDatabase(prev => ({
      ...prev,
      properties: prev.properties.map(prop =>
        prop.id === propertyId
          ? { ...prop, options: [...(prop.options || []), newOption] }
          : prop
      ),
    }));
  }, []);

  const removeSelectOption = useCallback((propertyId: string, optionId: string) => {
    setDatabase(prev => ({
      ...prev,
      properties: prev.properties.map(prop =>
        prop.id === propertyId
          ? { ...prop, options: prop.options?.filter(o => o.id !== optionId) }
          : prop
      ),
      items: prev.items.map(item => {
        const value = item.properties[propertyId];
        if (Array.isArray(value)) {
          return {
            ...item,
            properties: {
              ...item.properties,
              [propertyId]: value.filter(v => v !== optionId),
            },
          };
        } else if (value === optionId) {
          const { [propertyId]: _, ...restProperties } = item.properties;
          return { ...item, properties: restProperties };
        }
        return item;
      }),
    }));
  }, []);

  const setFilters = useCallback((filters: FilterCondition[]) => {
    setDatabase(prev => ({ ...prev, filters }));
  }, []);

  const addFilter = useCallback((filter: FilterCondition) => {
    setDatabase(prev => ({ ...prev, filters: [...prev.filters, filter] }));
  }, []);

  const removeFilter = useCallback((index: number) => {
    setDatabase(prev => ({
      ...prev,
      filters: prev.filters.filter((_, i) => i !== index),
    }));
  }, []);

  const setSorts = useCallback((sorts: SortCondition[]) => {
    setDatabase(prev => ({ ...prev, sorts }));
  }, []);

  const addSort = useCallback((sort: SortCondition) => {
    setDatabase(prev => ({ ...prev, sorts: [...prev.sorts, sort] }));
  }, []);

  const removeSort = useCallback((index: number) => {
    setDatabase(prev => ({
      ...prev,
      sorts: prev.sorts.filter((_, i) => i !== index),
    }));
  }, []);

  const setGroupBy = useCallback((group: GroupCondition | null) => {
    setDatabase(prev => ({ ...prev, groupBy: group }));
  }, []);

  const getFilteredAndSortedItems = useCallback(() => {
    let items = [...database.items];

    // Apply filters
    for (const filter of database.filters) {
      const property = database.properties.find(p => p.id === filter.propertyId);
      if (!property) continue;

      items = items.filter(item => {
        const value = item.properties[filter.propertyId];

        switch (filter.operator) {
          case 'equals':
            return value === filter.value;
          case 'not_equals':
            return value !== filter.value;
          case 'contains':
            if (Array.isArray(value)) {
              return value.includes(filter.value);
            }
            return String(value || '').toLowerCase().includes(String(filter.value).toLowerCase());
          case 'not_contains':
            if (Array.isArray(value)) {
              return !value.includes(filter.value);
            }
            return !String(value || '').toLowerCase().includes(String(filter.value).toLowerCase());
          case 'is_empty':
            return value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0);
          case 'is_not_empty':
            return value !== undefined && value !== null && value !== '' && !(Array.isArray(value) && value.length === 0);
          case 'greater_than':
            return Number(value) > Number(filter.value);
          case 'less_than':
            return Number(value) < Number(filter.value);
          default:
            return true;
        }
      });
    }

    // Apply sorts
    if (database.sorts.length > 0) {
      items.sort((a, b) => {
        for (const sort of database.sorts) {
          const property = database.properties.find(p => p.id === sort.propertyId);
          if (!property) continue;

          let aValue = a.properties[sort.propertyId];
          let bValue = b.properties[sort.propertyId];

          // Handle select types - sort by label
          if (property.type === 'select' && property.options) {
            const aOption = property.options.find(o => o.id === aValue);
            const bOption = property.options.find(o => o.id === bValue);
            aValue = aOption?.label || '';
            bValue = bOption?.label || '';
          }

          // Convert to comparable values
          const aComp = aValue ?? '';
          const bComp = bValue ?? '';

          let comparison = 0;
          if (typeof aComp === 'number' && typeof bComp === 'number') {
            comparison = aComp - bComp;
          } else {
            comparison = String(aComp).localeCompare(String(bComp));
          }

          if (comparison !== 0) {
            return sort.direction === 'asc' ? comparison : -comparison;
          }
        }
        return 0;
      });
    }

    return items;
  }, [database.items, database.filters, database.sorts, database.properties]);

  const getGroupedItems = useCallback(() => {
    const items = getFilteredAndSortedItems();
    const groups = new Map<string, DatabaseItem[]>();

    if (!database.groupBy) {
      groups.set('All Items', items);
      return groups;
    }

    const property = database.properties.find(p => p.id === database.groupBy!.propertyId);
    if (!property) {
      groups.set('All Items', items);
      return groups;
    }

    // Group items
    for (const item of items) {
      const value = item.properties[database.groupBy.propertyId];
      let groupKey = 'No Value';

      if (property.type === 'select' && property.options) {
        const option = property.options.find(o => o.id === value);
        groupKey = option?.label || 'No Value';
      } else if (property.type === 'multi-select' && property.options && Array.isArray(value)) {
        // For multi-select, we add to multiple groups
        if (value.length === 0) {
          const existing = groups.get('No Value') || [];
          groups.set('No Value', [...existing, item]);
        } else {
          for (const optionId of value) {
            const option = property.options.find(o => o.id === optionId);
            const key = option?.label || 'No Value';
            const existing = groups.get(key) || [];
            groups.set(key, [...existing, item]);
          }
        }
        continue;
      } else if (property.type === 'checkbox') {
        groupKey = value ? 'Checked' : 'Unchecked';
      } else if (value !== undefined && value !== null && value !== '') {
        groupKey = String(value);
      }

      const existing = groups.get(groupKey) || [];
      groups.set(groupKey, [...existing, item]);
    }

    // Add empty groups for select options
    if ((property.type === 'select' || property.type === 'multi-select') && property.options) {
      for (const option of property.options) {
        if (!groups.has(option.label)) {
          groups.set(option.label, []);
        }
      }
    }

    return groups;
  }, [database.groupBy, database.properties, getFilteredAndSortedItems]);

  return (
    <DatabaseContext.Provider
      value={{
        database,
        addItem,
        updateItem,
        deleteItem,
        updateItemProperty,
        addProperty,
        updateProperty,
        deleteProperty,
        addSelectOption,
        removeSelectOption,
        setFilters,
        addFilter,
        removeFilter,
        setSorts,
        addSort,
        removeSort,
        setGroupBy,
        getFilteredAndSortedItems,
        getGroupedItems,
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
}
