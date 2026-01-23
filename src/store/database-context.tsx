import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Database, DatabaseItem, DatabaseView, Property, PropertyType, FilterCondition, SortCondition, GroupCondition, SelectOption } from '@/types/database';
import { PROPERTY_COLORS } from '@/types/database';
import { createImportedDatabase } from '@/data/imported-database';
import { supabase, type DbItem, type DbProperty, type DbView, type DbDatabase } from '@/lib/supabase';
import { databaseService } from '@/services/database-service';
import { scheduleBackup, isBackupConfigured, getGistUrl } from '@/services/github-backup';

interface DatabaseContextType {
  database: Database;
  searchQuery: string;
  isLoading: boolean;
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
  const [database, setDatabase] = useState<Database | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [databaseId, setDatabaseId] = useState<string | null>(null);

  // Load database from Supabase on mount
  useEffect(() => {
    async function loadDatabase() {
      setIsLoading(true);
      try {
        // Try to get existing database
        let db = await databaseService.getFirstDatabase();

        if (!db) {
          // No database exists, seed with initial data
          console.log('No database found, seeding with initial data...');
          const initialData = createImportedDatabase();
          const newId = await databaseService.createDatabase(initialData);
          if (newId) {
            db = await databaseService.getDatabase(newId);
          }
        }

        if (db) {
          setDatabase(db);
          setDatabaseId(db.id);
        }
      } catch (error) {
        console.error('Failed to load database:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadDatabase();
  }, []);

  // Refresh data when tab becomes visible (handles stale WebSocket connections)
  useEffect(() => {
    if (!databaseId) return;

    const handleVisibilityChange = async () => {
      if (document.visibilityState === 'visible') {
        // Tab became visible - fetch fresh data to sync any missed updates
        try {
          const freshDb = await databaseService.getDatabase(databaseId);
          if (freshDb) {
            setDatabase(freshDb);
          }
        } catch (error) {
          console.error('Failed to refresh database on visibility change:', error);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [databaseId]);

  // Set up realtime subscriptions
  useEffect(() => {
    if (!databaseId) return;

    const channel = supabase.channel(`database:${databaseId}`)
      .on('system', { event: '*' }, (status) => {
        console.log('Supabase channel status:', status);
      })
      // Items changes
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'items', filter: `database_id=eq.${databaseId}` },
        (payload) => {
          console.log('Realtime INSERT item:', payload);
          const newItem = payload.new as DbItem;
          setDatabase(prev => {
            if (!prev) return prev;
            // Check if item already exists (from our own optimistic update)
            if (prev.items.some(i => i.id === newItem.id)) return prev;
            return {
              ...prev,
              items: [...prev.items, {
                id: newItem.id,
                name: newItem.name,
                content: newItem.content ?? '',
                properties: (newItem.properties ?? {}) as Record<string, unknown>,
                createdAt: new Date(newItem.created_at),
                updatedAt: new Date(newItem.updated_at),
              }],
            };
          });
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'items', filter: `database_id=eq.${databaseId}` },
        (payload) => {
          console.log('Realtime UPDATE item:', payload);
          const updated = payload.new as DbItem;
          setDatabase(prev => {
            if (!prev) return prev;
            return {
              ...prev,
              items: prev.items.map(item =>
                item.id === updated.id
                  ? {
                      id: updated.id,
                      name: updated.name,
                      content: updated.content ?? '',
                      properties: (updated.properties ?? {}) as Record<string, unknown>,
                      createdAt: new Date(updated.created_at),
                      updatedAt: new Date(updated.updated_at),
                    }
                  : item
              ),
            };
          });
        }
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'items', filter: `database_id=eq.${databaseId}` },
        (payload) => {
          const deleted = payload.old as { id: string };
          setDatabase(prev => {
            if (!prev) return prev;
            return {
              ...prev,
              items: prev.items.filter(item => item.id !== deleted.id),
            };
          });
        }
      )
      // Properties changes
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'properties', filter: `database_id=eq.${databaseId}` },
        (payload) => {
          console.log('Realtime INSERT property:', payload);
          const newProp = payload.new as DbProperty;
          setDatabase(prev => {
            if (!prev) return prev;
            if (prev.properties.some(p => p.id === newProp.id)) return prev;
            return {
              ...prev,
              properties: [...prev.properties, {
                id: newProp.id,
                name: newProp.name,
                type: newProp.type as PropertyType,
                options: (newProp.options ?? []) as SelectOption[],
              }],
            };
          });
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'properties', filter: `database_id=eq.${databaseId}` },
        (payload) => {
          const updated = payload.new as DbProperty;
          setDatabase(prev => {
            if (!prev) return prev;
            return {
              ...prev,
              properties: prev.properties.map(prop =>
                prop.id === updated.id
                  ? {
                      id: updated.id,
                      name: updated.name,
                      type: updated.type as PropertyType,
                      options: (updated.options ?? []) as SelectOption[],
                    }
                  : prop
              ),
            };
          });
        }
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'properties', filter: `database_id=eq.${databaseId}` },
        (payload) => {
          const deleted = payload.old as { id: string };
          setDatabase(prev => {
            if (!prev) return prev;
            return {
              ...prev,
              properties: prev.properties.filter(prop => prop.id !== deleted.id),
            };
          });
        }
      )
      // Views changes
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'views', filter: `database_id=eq.${databaseId}` },
        (payload) => {
          const newView = payload.new as DbView;
          setDatabase(prev => {
            if (!prev) return prev;
            if (prev.views.some(v => v.id === newView.id)) return prev;
            return {
              ...prev,
              views: [...prev.views, {
                id: newView.id,
                name: newView.name,
                filters: (newView.filters ?? []) as FilterCondition[],
                sorts: (newView.sorts ?? []) as SortCondition[],
                groupBy: newView.group_by as GroupCondition | null,
                columnOrder: newView.column_order ?? [],
              }],
            };
          });
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'views', filter: `database_id=eq.${databaseId}` },
        (payload) => {
          const updated = payload.new as DbView;
          setDatabase(prev => {
            if (!prev) return prev;
            return {
              ...prev,
              views: prev.views.map(view =>
                view.id === updated.id
                  ? {
                      id: updated.id,
                      name: updated.name,
                      filters: (updated.filters ?? []) as FilterCondition[],
                      sorts: (updated.sorts ?? []) as SortCondition[],
                      groupBy: updated.group_by as GroupCondition | null,
                      columnOrder: updated.column_order ?? [],
                    }
                  : view
              ),
            };
          });
        }
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'views', filter: `database_id=eq.${databaseId}` },
        (payload) => {
          const deleted = payload.old as { id: string };
          setDatabase(prev => {
            if (!prev) return prev;
            return {
              ...prev,
              views: prev.views.filter(view => view.id !== deleted.id),
            };
          });
        }
      )
      // Database metadata changes (excluding activeViewId which should be local to each tab)
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'databases', filter: `id=eq.${databaseId}` },
        (payload) => {
          const updated = payload.new as DbDatabase;
          setDatabase(prev => {
            if (!prev) return prev;
            return {
              ...prev,
              name: updated.name,
              description: updated.description ?? '',
              nameColumnLabel: updated.name_column_label ?? 'Name',
              columnWidths: (updated.column_widths ?? {}) as Record<string, number>,
              // Note: activeViewId intentionally not synced - view selection is per-tab
            };
          });
        }
      )
      .subscribe((status) => {
        console.log('Supabase subscription status:', status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [databaseId]);

  // Auto-backup to GitHub Gist when database changes
  useEffect(() => {
    if (!database || isLoading) return;

    // Schedule a debounced backup
    scheduleBackup(database);
  }, [database, isLoading]);

  // Log backup status on mount
  useEffect(() => {
    if (isBackupConfigured()) {
      const gistUrl = database?.backupGistId ? getGistUrl(database.backupGistId) : null;
      if (gistUrl) {
        console.log('GitHub backup configured. Gist URL:', gistUrl);
      } else {
        console.log('GitHub backup configured. A new gist will be created on first change.');
      }
    } else {
      console.log('GitHub backup not configured. Set VITE_GITHUB_BACKUP_TOKEN to enable.');
    }
  }, [database?.backupGistId]);

  // Item operations with optimistic updates
  const addItem = useCallback((name = 'Untitled') => {
    // Pre-populate properties based on active view's filters so the new item
    // matches the current filter criteria and remains visible
    const initialProperties: Record<string, unknown> = {};

    if (database) {
      const currentView = database.views.find(v => v.id === database.activeViewId) || database.views[0];
      const filters = currentView?.filters || [];

      for (const filter of filters) {
        const property = database.properties.find(p => p.id === filter.propertyId);
        if (!property) continue;

        switch (filter.operator) {
          case 'equals':
            // Set the property to the exact filter value
            initialProperties[filter.propertyId] = filter.value;
            break;
          case 'contains':
            // For multi-select, add the value to an array
            if (property.type === 'multi-select') {
              const existing = initialProperties[filter.propertyId];
              if (Array.isArray(existing)) {
                if (!existing.includes(filter.value)) {
                  existing.push(filter.value);
                }
              } else {
                initialProperties[filter.propertyId] = [filter.value];
              }
            } else if (property.type === 'select') {
              // For select, set to the filter value
              initialProperties[filter.propertyId] = filter.value;
            }
            // For text fields, we can't guarantee the value will contain the search term
            break;
          case 'is_not_empty':
            // For checkbox, set to true; for others, we can't set a meaningful default
            if (property.type === 'checkbox') {
              initialProperties[filter.propertyId] = true;
            }
            break;
        }
      }
    }

    const newItem: DatabaseItem = {
      id: uuidv4(),
      name,
      content: '',
      properties: initialProperties,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      return { ...prev, items: [...prev.items, newItem] };
    });

    // Persist to Supabase
    if (databaseId) {
      databaseService.createItem(databaseId, newItem);
    }

    return newItem;
  }, [databaseId, database]);

  const updateItem = useCallback((id: string, updates: Partial<DatabaseItem>) => {
    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        items: prev.items.map(item =>
          item.id === id ? { ...item, ...updates, updatedAt: new Date() } : item
        ),
      };
    });

    // Persist to Supabase
    databaseService.updateItem(id, updates);
  }, []);

  const deleteItem = useCallback((id: string) => {
    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      return { ...prev, items: prev.items.filter(item => item.id !== id) };
    });

    // Persist to Supabase
    databaseService.deleteItem(id);
  }, []);

  const updateItemProperty = useCallback((itemId: string, propertyId: string, value: unknown) => {
    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      return {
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
      };
    });

    // Persist - need to fetch current item properties and update
    setDatabase(prev => {
      if (!prev) return prev;
      const item = prev.items.find(i => i.id === itemId);
      if (item) {
        const newProperties = { ...item.properties, [propertyId]: value };
        databaseService.updateItem(itemId, { properties: newProperties });
      }
      return prev;
    });
  }, []);

  const addProperty = useCallback((name: string, type: PropertyType) => {
    const newProperty: Property = {
      id: uuidv4(),
      name,
      type,
      options: type === 'select' || type === 'multi-select' ? [] : undefined,
    };

    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        properties: [...prev.properties, newProperty],
        views: prev.views.map(view => ({
          ...view,
          columnOrder: [...view.columnOrder, newProperty.id],
        })),
      };
    });

    // Persist to Supabase
    if (databaseId) {
      setDatabase(prev => {
        if (!prev) return prev;
        databaseService.createProperty(databaseId, newProperty, prev.properties.length);
        // Also update views with new column order
        prev.views.forEach(view => {
          databaseService.updateView(view.id, { columnOrder: [...view.columnOrder, newProperty.id] });
        });
        return prev;
      });
    }

    return newProperty;
  }, [databaseId]);

  const updateProperty = useCallback((id: string, updates: Partial<Property>) => {
    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        properties: prev.properties.map(prop =>
          prop.id === id ? { ...prop, ...updates } : prop
        ),
      };
    });

    // Persist to Supabase
    databaseService.updateProperty(id, updates);
  }, []);

  const deleteProperty = useCallback((id: string) => {
    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        properties: prev.properties.filter(prop => prop.id !== id),
        items: prev.items.map(item => {
          const { [id]: _, ...restProperties } = item.properties;
          return { ...item, properties: restProperties };
        }),
        views: prev.views.map(view => ({
          ...view,
          columnOrder: view.columnOrder.filter(colId => colId !== id),
          filters: view.filters.filter(f => f.propertyId !== id),
          sorts: view.sorts.filter(s => s.propertyId !== id),
          groupBy: view.groupBy?.propertyId === id ? null : view.groupBy,
        })),
      };
    });

    // Persist to Supabase
    if (databaseId) {
      databaseService.deleteProperty(id);
      databaseService.removePropertyFromAllItems(databaseId, id);
      // Update views
      setDatabase(prev => {
        if (!prev) return prev;
        prev.views.forEach(view => {
          databaseService.updateView(view.id, {
            columnOrder: view.columnOrder.filter(colId => colId !== id),
            filters: view.filters.filter(f => f.propertyId !== id),
            sorts: view.sorts.filter(s => s.propertyId !== id),
            groupBy: view.groupBy?.propertyId === id ? null : view.groupBy,
          });
        });
        return prev;
      });
    }
  }, [databaseId]);

  const addSelectOption = useCallback((propertyId: string, label: string) => {
    const newOption: SelectOption = {
      id: uuidv4(),
      label,
      color: PROPERTY_COLORS[Math.floor(Math.random() * PROPERTY_COLORS.length)].value,
    };

    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      const property = prev.properties.find(p => p.id === propertyId);
      if (!property) return prev;

      const updatedOptions = [...(property.options || []), newOption];

      // Also persist
      databaseService.updateProperty(propertyId, { options: updatedOptions });

      return {
        ...prev,
        properties: prev.properties.map(prop =>
          prop.id === propertyId
            ? { ...prop, options: updatedOptions }
            : prop
        ),
      };
    });
  }, []);

  const removeSelectOption = useCallback((propertyId: string, optionId: string) => {
    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      const property = prev.properties.find(p => p.id === propertyId);
      if (!property) return prev;

      const updatedOptions = property.options?.filter(o => o.id !== optionId) || [];

      // Persist property update
      databaseService.updateProperty(propertyId, { options: updatedOptions });

      // Also update items
      if (databaseId) {
        databaseService.removeSelectOptionFromItems(databaseId, propertyId, optionId);
      }

      return {
        ...prev,
        properties: prev.properties.map(prop =>
          prop.id === propertyId
            ? { ...prop, options: updatedOptions }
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
      };
    });
  }, [databaseId]);

  const updateSelectOption = useCallback((propertyId: string, optionId: string, label: string) => {
    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      const property = prev.properties.find(p => p.id === propertyId);
      if (!property) return prev;

      const updatedOptions = property.options?.map(o =>
        o.id === optionId ? { ...o, label } : o
      ) || [];

      // Persist
      databaseService.updateProperty(propertyId, { options: updatedOptions });

      return {
        ...prev,
        properties: prev.properties.map(prop =>
          prop.id === propertyId
            ? { ...prop, options: updatedOptions }
            : prop
        ),
      };
    });
  }, []);

  const reorderColumns = useCallback((fromIndex: number, toIndex: number) => {
    setDatabase(prev => {
      if (!prev) return prev;
      const activeView = prev.views.find(v => v.id === prev.activeViewId);
      if (!activeView) return prev;

      const newOrder = [...activeView.columnOrder];
      const [moved] = newOrder.splice(fromIndex, 1);
      newOrder.splice(toIndex, 0, moved);

      // Persist
      databaseService.updateView(activeView.id, { columnOrder: newOrder });

      return {
        ...prev,
        views: prev.views.map(view =>
          view.id === prev.activeViewId ? { ...view, columnOrder: newOrder } : view
        ),
      };
    });
  }, []);

  const setDatabaseName = useCallback((name: string) => {
    setDatabase(prev => {
      if (!prev) return prev;
      if (databaseId) {
        databaseService.updateDatabaseMeta(databaseId, { name });
      }
      return { ...prev, name };
    });
  }, [databaseId]);

  const setDatabaseDescription = useCallback((description: string) => {
    setDatabase(prev => {
      if (!prev) return prev;
      if (databaseId) {
        databaseService.updateDatabaseMeta(databaseId, { description });
      }
      return { ...prev, description };
    });
  }, [databaseId]);

  const setNameColumnLabel = useCallback((label: string) => {
    setDatabase(prev => {
      if (!prev) return prev;
      if (databaseId) {
        databaseService.updateDatabaseMeta(databaseId, { nameColumnLabel: label });
      }
      return { ...prev, nameColumnLabel: label };
    });
  }, [databaseId]);

  const setColumnWidth = useCallback((columnId: string, width: number) => {
    setDatabase(prev => {
      if (!prev) return prev;
      const newWidths = { ...prev.columnWidths, [columnId]: width };
      if (databaseId) {
        databaseService.updateDatabaseMeta(databaseId, { columnWidths: newWidths });
      }
      return { ...prev, columnWidths: newWidths };
    });
  }, [databaseId]);

  const resetToDefault = useCallback(async () => {
    if (!databaseId) return;

    // Delete all items, properties, views from current database
    const { data: items } = await supabase.from('items').select('id').eq('database_id', databaseId);
    const { data: properties } = await supabase.from('properties').select('id').eq('database_id', databaseId);
    const { data: views } = await supabase.from('views').select('id').eq('database_id', databaseId);

    if (items) await Promise.all(items.map(i => supabase.from('items').delete().eq('id', i.id)));
    if (properties) await Promise.all(properties.map(p => supabase.from('properties').delete().eq('id', p.id)));
    if (views) await Promise.all(views.map(v => supabase.from('views').delete().eq('id', v.id)));

    // Re-seed with initial data
    const initialData = createImportedDatabase();

    // Insert new data
    if (initialData.properties.length > 0) {
      await supabase.from('properties').insert(
        initialData.properties.map((p, i) => ({
          id: p.id,
          database_id: databaseId,
          name: p.name,
          type: p.type,
          options: p.options ?? [],
          position: i,
        }))
      );
    }

    if (initialData.items.length > 0) {
      await supabase.from('items').insert(
        initialData.items.map(item => ({
          id: item.id,
          database_id: databaseId,
          name: item.name,
          content: item.content,
          properties: item.properties,
        }))
      );
    }

    if (initialData.views.length > 0) {
      await supabase.from('views').insert(
        initialData.views.map((view, i) => ({
          id: view.id,
          database_id: databaseId,
          name: view.name,
          filters: view.filters,
          sorts: view.sorts,
          group_by: view.groupBy,
          column_order: view.columnOrder,
          position: i,
        }))
      );

      await supabase.from('databases').update({
        name: initialData.name,
        description: initialData.description,
        name_column_label: initialData.nameColumnLabel,
        column_widths: initialData.columnWidths,
        active_view_id: initialData.views[0].id,
      }).eq('id', databaseId);
    }

    // Reload database
    const db = await databaseService.getDatabase(databaseId);
    if (db) setDatabase(db);
  }, [databaseId]);

  // Get active view (computed)
  const activeView = database?.views.find(v => v.id === database.activeViewId) || database?.views[0] || {
    id: '',
    name: 'All Items',
    filters: [],
    sorts: [],
    groupBy: null,
    columnOrder: ['name'],
  };

  // View management functions
  const addView = useCallback((name?: string) => {
    if (!database || !databaseId) return activeView;

    const viewCount = database.views.length;
    const newView: DatabaseView = {
      id: crypto.randomUUID(),
      name: name || `View ${viewCount + 1}`,
      filters: [],
      sorts: [],
      groupBy: null,
      columnOrder: [...activeView.columnOrder],
    };

    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        views: [...prev.views, newView],
        activeViewId: newView.id,
      };
    });

    // Persist
    databaseService.createView(databaseId, newView, viewCount);
    databaseService.updateDatabaseMeta(databaseId, { activeViewId: newView.id });

    return newView;
  }, [database, databaseId, activeView]);

  const deleteView = useCallback((id: string) => {
    if (!database || !databaseId) return;
    if (database.views.length <= 1) return;

    const newViews = database.views.filter(v => v.id !== id);
    const newActiveViewId = database.activeViewId === id ? newViews[0].id : database.activeViewId;

    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        views: newViews,
        activeViewId: newActiveViewId,
      };
    });

    // Persist
    databaseService.deleteView(id);
    if (database.activeViewId === id) {
      databaseService.updateDatabaseMeta(databaseId, { activeViewId: newActiveViewId });
    }
  }, [database, databaseId]);

  const renameView = useCallback((id: string, name: string) => {
    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        views: prev.views.map(v => v.id === id ? { ...v, name } : v),
      };
    });

    // Persist
    databaseService.updateView(id, { name });
  }, []);

  const setActiveView = useCallback((id: string) => {
    setDatabase(prev => {
      if (!prev) return prev;
      if (databaseId) {
        databaseService.updateDatabaseMeta(databaseId, { activeViewId: id });
      }
      return { ...prev, activeViewId: id };
    });
  }, [databaseId]);

  const duplicateView = useCallback((id: string) => {
    if (!database || !databaseId) return activeView;

    const viewToDuplicate = database.views.find(v => v.id === id);
    if (!viewToDuplicate) return activeView;

    const newView: DatabaseView = {
      id: crypto.randomUUID(),
      name: `${viewToDuplicate.name} (copy)`,
      filters: [...viewToDuplicate.filters],
      sorts: [...viewToDuplicate.sorts],
      groupBy: viewToDuplicate.groupBy,
      columnOrder: [...viewToDuplicate.columnOrder],
    };

    // Optimistic update
    setDatabase(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        views: [...prev.views, newView],
        activeViewId: newView.id,
      };
    });

    // Persist
    databaseService.createView(databaseId, newView, database.views.length);
    databaseService.updateDatabaseMeta(databaseId, { activeViewId: newView.id });

    return newView;
  }, [database, databaseId, activeView]);

  // Filter/sort/group operations
  const setFilters = useCallback((filters: FilterCondition[]) => {
    if (!database) return;

    setDatabase(prev => {
      if (!prev) return prev;
      const viewId = prev.activeViewId;
      databaseService.updateView(viewId, { filters });
      return {
        ...prev,
        views: prev.views.map(v => v.id === viewId ? { ...v, filters } : v),
      };
    });
  }, [database]);

  const addFilter = useCallback((filter: FilterCondition) => {
    if (!database) return;

    setDatabase(prev => {
      if (!prev) return prev;
      const view = prev.views.find(v => v.id === prev.activeViewId);
      if (!view) return prev;

      const newFilters = [...view.filters, filter];
      databaseService.updateView(view.id, { filters: newFilters });

      return {
        ...prev,
        views: prev.views.map(v => v.id === prev.activeViewId ? { ...v, filters: newFilters } : v),
      };
    });
  }, [database]);

  const removeFilter = useCallback((index: number) => {
    if (!database) return;

    setDatabase(prev => {
      if (!prev) return prev;
      const view = prev.views.find(v => v.id === prev.activeViewId);
      if (!view) return prev;

      const newFilters = view.filters.filter((_, i) => i !== index);
      databaseService.updateView(view.id, { filters: newFilters });

      return {
        ...prev,
        views: prev.views.map(v => v.id === prev.activeViewId ? { ...v, filters: newFilters } : v),
      };
    });
  }, [database]);

  const setSorts = useCallback((sorts: SortCondition[]) => {
    if (!database) return;

    setDatabase(prev => {
      if (!prev) return prev;
      const viewId = prev.activeViewId;
      databaseService.updateView(viewId, { sorts });
      return {
        ...prev,
        views: prev.views.map(v => v.id === viewId ? { ...v, sorts } : v),
      };
    });
  }, [database]);

  const addSort = useCallback((sort: SortCondition) => {
    if (!database) return;

    setDatabase(prev => {
      if (!prev) return prev;
      const view = prev.views.find(v => v.id === prev.activeViewId);
      if (!view) return prev;

      const newSorts = [...view.sorts, sort];
      databaseService.updateView(view.id, { sorts: newSorts });

      return {
        ...prev,
        views: prev.views.map(v => v.id === prev.activeViewId ? { ...v, sorts: newSorts } : v),
      };
    });
  }, [database]);

  const removeSort = useCallback((index: number) => {
    if (!database) return;

    setDatabase(prev => {
      if (!prev) return prev;
      const view = prev.views.find(v => v.id === prev.activeViewId);
      if (!view) return prev;

      const newSorts = view.sorts.filter((_, i) => i !== index);
      databaseService.updateView(view.id, { sorts: newSorts });

      return {
        ...prev,
        views: prev.views.map(v => v.id === prev.activeViewId ? { ...v, sorts: newSorts } : v),
      };
    });
  }, [database]);

  const setGroupBy = useCallback((group: GroupCondition | null) => {
    if (!database) return;

    setDatabase(prev => {
      if (!prev) return prev;
      const viewId = prev.activeViewId;
      databaseService.updateView(viewId, { groupBy: group });
      return {
        ...prev,
        views: prev.views.map(v => v.id === viewId ? { ...v, groupBy: group } : v),
      };
    });
  }, [database]);

  const getFilteredAndSortedItems = useCallback(() => {
    if (!database) return [];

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
  }, [database, activeView.filters, activeView.sorts, searchQuery]);

  const getGroupedItems = useCallback(() => {
    const items = getFilteredAndSortedItems();
    const groups = new Map<string, DatabaseItem[]>();

    if (!database || !activeView.groupBy) {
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
  }, [database, activeView.groupBy, getFilteredAndSortedItems]);

  // Don't render until initial data is loaded
  if (isLoading || !database) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-muted-foreground">Loading database...</div>
      </div>
    );
  }

  return (
    <DatabaseContext.Provider
      value={{
        database,
        searchQuery,
        isLoading,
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
