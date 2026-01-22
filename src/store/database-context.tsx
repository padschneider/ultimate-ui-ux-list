import { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Database, DatabaseItem, DatabaseView, Property, PropertyType, FilterCondition, SortCondition, GroupCondition, SelectOption } from '@/types/database';
import { PROPERTY_COLORS } from '@/types/database';
import { createImportedDatabase } from '@/data/imported-database';

const STORAGE_KEY = 'notion-database';
const API_URL = '/api/database';
const SAVE_DEBOUNCE_MS = 500;

function serializeDatabase(db: Database): string {
  return JSON.stringify(db, (_key, value) => {
    if (value instanceof Date) {
      return { __type: 'Date', value: value.toISOString() };
    }
    return value;
  }, 2);
}

function deserializeDatabase(json: string): Database {
  return JSON.parse(json, (_key, value) => {
    if (value && typeof value === 'object' && value.__type === 'Date') {
      return new Date(value.value);
    }
    return value;
  });
}

// Migration function to upgrade old database format to new views format
function migrateDatabase(db: Database): Database {
  // Ensure columnWidths exists
  if (!db.columnWidths) {
    db.columnWidths = {};
  }

  // Get default column order from properties
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const legacyColumnOrder = (db as any).columnOrder || ['name', ...db.properties.map(p => p.id)];

  // Migrate to views if not present
  if (!db.views || db.views.length === 0) {
    // Create default view from existing root-level settings
    const defaultView: DatabaseView = {
      id: crypto.randomUUID(),
      name: 'All Items',
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      filters: (db as any).filters || [],
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      sorts: (db as any).sorts || [],
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      groupBy: (db as any).groupBy || null,
      columnOrder: legacyColumnOrder,
    };
    db.views = [defaultView];
    db.activeViewId = defaultView.id;
  } else {
    // Migrate existing views that don't have columnOrder
    db.views = db.views.map(view => {
      if (!view.columnOrder) {
        return { ...view, columnOrder: legacyColumnOrder };
      }
      return view;
    });
  }

  // Ensure activeViewId points to a valid view
  if (!db.views.find(v => v.id === db.activeViewId)) {
    db.activeViewId = db.views[0].id;
  }

  return db;
}

// localStorage functions (cache for offline/production)
function saveToStorage(db: Database): void {
  try {
    localStorage.setItem(STORAGE_KEY, serializeDatabase(db));
  } catch (e) {
    console.error('Failed to save database to localStorage:', e);
  }
}

// API functions (for dev server - saves to file)
async function loadFromApi(): Promise<Database | null> {
  try {
    const res = await fetch(API_URL);
    if (res.ok) {
      const text = await res.text();
      return migrateDatabase(deserializeDatabase(text));
    }
  } catch {
    // API not available (production build)
  }
  return null;
}

async function saveToApi(db: Database): Promise<boolean> {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: serializeDatabase(db),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function deleteFromApi(): Promise<boolean> {
  try {
    const res = await fetch(API_URL, { method: 'DELETE' });
    return res.ok;
  } catch {
    return false;
  }
}

interface DatabaseContextType {
  database: Database;
  searchQuery: string;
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
  updateSelectOption: (propertyId: string, optionId: string, label: string) => void;
  // Database metadata
  setDatabaseName: (name: string) => void;
  setDatabaseDescription: (description: string) => void;
  // Column operations
  reorderColumns: (fromIndex: number, toIndex: number) => void;
  setNameColumnLabel: (label: string) => void;
  setColumnWidth: (columnId: string, width: number) => void;
  // View management
  activeView: DatabaseView;
  addView: (name?: string) => DatabaseView;
  deleteView: (id: string) => void;
  renameView: (id: string, name: string) => void;
  setActiveView: (id: string) => void;
  duplicateView: (id: string) => DatabaseView;
  // Active view filter/sort/group operations
  setFilters: (filters: FilterCondition[]) => void;
  addFilter: (filter: FilterCondition) => void;
  removeFilter: (index: number) => void;
  setSorts: (sorts: SortCondition[]) => void;
  addSort: (sort: SortCondition) => void;
  removeSort: (index: number) => void;
  setGroupBy: (group: GroupCondition | null) => void;
  setSearchQuery: (query: string) => void;
  // Computed
  getFilteredAndSortedItems: () => DatabaseItem[];
  getGroupedItems: () => Map<string, DatabaseItem[]>;
  // Storage
  resetToDefault: () => void;
}

const DatabaseContext = createContext<DatabaseContextType | null>(null);

export function DatabaseProvider({ children }: { children: ReactNode }) {
  const [database, setDatabase] = useState<Database>(createImportedDatabase);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load from API (JSON file) on mount - this is the source of truth
  useEffect(() => {
    loadFromApi().then(data => {
      if (data) {
        setDatabase(data);
        saveToStorage(data); // Sync to localStorage
      }
      setIsLoaded(true);
    });
  }, []);

  // Auto-save to localStorage and API (debounced) on every change
  useEffect(() => {
    // Skip saving until initial load completes
    if (!isLoaded) {
      return;
    }

    // Always save to localStorage immediately
    saveToStorage(database);

    // Debounce API saves to avoid excessive file writes during rapid changes
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = setTimeout(() => {
      saveToApi(database);
    }, SAVE_DEBOUNCE_MS);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [database, isLoaded]);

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
      // Add new property to all views' columnOrder
      views: prev.views.map(view => ({
        ...view,
        columnOrder: [...view.columnOrder, newProperty.id],
      })),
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
      // Clean up filters/sorts/groupBy/columnOrder from ALL views
      views: prev.views.map(view => ({
        ...view,
        columnOrder: view.columnOrder.filter(colId => colId !== id),
        filters: view.filters.filter(f => f.propertyId !== id),
        sorts: view.sorts.filter(s => s.propertyId !== id),
        groupBy: view.groupBy?.propertyId === id ? null : view.groupBy,
      })),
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

  const updateSelectOption = useCallback((propertyId: string, optionId: string, label: string) => {
    setDatabase(prev => ({
      ...prev,
      properties: prev.properties.map(prop =>
        prop.id === propertyId
          ? {
              ...prop,
              options: prop.options?.map(o =>
                o.id === optionId ? { ...o, label } : o
              ),
            }
          : prop
      ),
    }));
  }, []);

  const reorderColumns = useCallback((fromIndex: number, toIndex: number) => {
    setDatabase(prev => {
      return {
        ...prev,
        views: prev.views.map(view => {
          if (view.id !== prev.activeViewId) return view;
          const newOrder = [...view.columnOrder];
          const [moved] = newOrder.splice(fromIndex, 1);
          newOrder.splice(toIndex, 0, moved);
          return { ...view, columnOrder: newOrder };
        }),
      };
    });
  }, []);

  const setDatabaseName = useCallback((name: string) => {
    setDatabase(prev => ({ ...prev, name }));
  }, []);

  const setDatabaseDescription = useCallback((description: string) => {
    setDatabase(prev => ({ ...prev, description }));
  }, []);

  const setNameColumnLabel = useCallback((label: string) => {
    setDatabase(prev => ({ ...prev, nameColumnLabel: label }));
  }, []);

  const setColumnWidth = useCallback((columnId: string, width: number) => {
    setDatabase(prev => ({
      ...prev,
      columnWidths: { ...prev.columnWidths, [columnId]: width },
    }));
  }, []);

  const resetToDefault = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    deleteFromApi();
    setDatabase(createImportedDatabase());
  }, []);

  // Get active view (computed)
  const activeView = database.views.find(v => v.id === database.activeViewId) || database.views[0];

  // View management functions
  const addView = useCallback((name?: string) => {
    const viewCount = database.views.length;
    // Copy columnOrder from active view for new views
    const currentColumnOrder = activeView.columnOrder;
    const newView: DatabaseView = {
      id: crypto.randomUUID(),
      name: name || `View ${viewCount + 1}`,
      filters: [],
      sorts: [],
      groupBy: null,
      columnOrder: [...currentColumnOrder],
    };
    setDatabase(prev => ({
      ...prev,
      views: [...prev.views, newView],
      activeViewId: newView.id,
    }));
    return newView;
  }, [database.views.length, activeView.columnOrder]);

  const deleteView = useCallback((id: string) => {
    setDatabase(prev => {
      // Don't delete if it's the last view
      if (prev.views.length <= 1) return prev;

      const newViews = prev.views.filter(v => v.id !== id);
      // If we're deleting the active view, switch to the first remaining view
      const newActiveViewId = prev.activeViewId === id ? newViews[0].id : prev.activeViewId;

      return {
        ...prev,
        views: newViews,
        activeViewId: newActiveViewId,
      };
    });
  }, []);

  const renameView = useCallback((id: string, name: string) => {
    setDatabase(prev => ({
      ...prev,
      views: prev.views.map(v => v.id === id ? { ...v, name } : v),
    }));
  }, []);

  const setActiveView = useCallback((id: string) => {
    setDatabase(prev => ({ ...prev, activeViewId: id }));
  }, []);

  const duplicateView = useCallback((id: string) => {
    const viewToDuplicate = database.views.find(v => v.id === id);
    if (!viewToDuplicate) return database.views[0];

    const newView: DatabaseView = {
      id: crypto.randomUUID(),
      name: `${viewToDuplicate.name} (copy)`,
      filters: [...viewToDuplicate.filters],
      sorts: [...viewToDuplicate.sorts],
      groupBy: viewToDuplicate.groupBy,
      columnOrder: [...viewToDuplicate.columnOrder],
    };
    setDatabase(prev => ({
      ...prev,
      views: [...prev.views, newView],
      activeViewId: newView.id,
    }));
    return newView;
  }, [database.views]);

  // Filter/sort/group operations now operate on the active view
  const setFilters = useCallback((filters: FilterCondition[]) => {
    setDatabase(prev => ({
      ...prev,
      views: prev.views.map(v =>
        v.id === prev.activeViewId ? { ...v, filters } : v
      ),
    }));
  }, []);

  const addFilter = useCallback((filter: FilterCondition) => {
    setDatabase(prev => ({
      ...prev,
      views: prev.views.map(v =>
        v.id === prev.activeViewId ? { ...v, filters: [...v.filters, filter] } : v
      ),
    }));
  }, []);

  const removeFilter = useCallback((index: number) => {
    setDatabase(prev => ({
      ...prev,
      views: prev.views.map(v =>
        v.id === prev.activeViewId ? { ...v, filters: v.filters.filter((_, i) => i !== index) } : v
      ),
    }));
  }, []);

  const setSorts = useCallback((sorts: SortCondition[]) => {
    setDatabase(prev => ({
      ...prev,
      views: prev.views.map(v =>
        v.id === prev.activeViewId ? { ...v, sorts } : v
      ),
    }));
  }, []);

  const addSort = useCallback((sort: SortCondition) => {
    setDatabase(prev => ({
      ...prev,
      views: prev.views.map(v =>
        v.id === prev.activeViewId ? { ...v, sorts: [...v.sorts, sort] } : v
      ),
    }));
  }, []);

  const removeSort = useCallback((index: number) => {
    setDatabase(prev => ({
      ...prev,
      views: prev.views.map(v =>
        v.id === prev.activeViewId ? { ...v, sorts: v.sorts.filter((_, i) => i !== index) } : v
      ),
    }));
  }, []);

  const setGroupBy = useCallback((group: GroupCondition | null) => {
    setDatabase(prev => ({
      ...prev,
      views: prev.views.map(v =>
        v.id === prev.activeViewId ? { ...v, groupBy: group } : v
      ),
    }));
  }, []);

  const getFilteredAndSortedItems = useCallback(() => {
    let items = [...database.items];

    // Apply search filter on name
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(item => item.name.toLowerCase().includes(query));
    }

    // Apply filters from active view
    for (const filter of activeView.filters) {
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

    // Apply sorts from active view
    if (activeView.sorts.length > 0) {
      items.sort((a, b) => {
        for (const sort of activeView.sorts) {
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
  }, [database.items, activeView.filters, activeView.sorts, database.properties, searchQuery]);

  const getGroupedItems = useCallback(() => {
    const items = getFilteredAndSortedItems();
    const groups = new Map<string, DatabaseItem[]>();

    if (!activeView.groupBy) {
      groups.set('All Items', items);
      return groups;
    }

    const property = database.properties.find(p => p.id === activeView.groupBy!.propertyId);
    if (!property) {
      groups.set('All Items', items);
      return groups;
    }

    // Group items
    for (const item of items) {
      const value = item.properties[activeView.groupBy.propertyId];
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
  }, [activeView.groupBy, database.properties, getFilteredAndSortedItems]);

  // Don't render until initial data is loaded to prevent flash of default content
  if (!isLoaded) {
    return null;
  }

  return (
    <DatabaseContext.Provider
      value={{
        database,
        searchQuery,
        addItem,
        updateItem,
        deleteItem,
        updateItemProperty,
        addProperty,
        updateProperty,
        deleteProperty,
        addSelectOption,
        removeSelectOption,
        updateSelectOption,
        setDatabaseName,
        setDatabaseDescription,
        reorderColumns,
        setNameColumnLabel,
        setColumnWidth,
        activeView,
        addView,
        deleteView,
        renameView,
        setActiveView,
        duplicateView,
        setFilters,
        addFilter,
        removeFilter,
        setSorts,
        addSort,
        removeSort,
        setGroupBy,
        setSearchQuery,
        getFilteredAndSortedItems,
        getGroupedItems,
        resetToDefault,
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
