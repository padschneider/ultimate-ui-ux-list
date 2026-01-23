import { supabase, type DbDatabase, type DbProperty, type DbItem, type DbView } from '@/lib/supabase';
import type { Database, DatabaseItem, Property, DatabaseView, PropertyType, SelectOption, FilterCondition, SortCondition, GroupCondition } from '@/types/database';

// Map from DB types to app types
function mapPropertyFromDb(p: DbProperty): Property {
  return {
    id: p.id,
    name: p.name,
    type: p.type as PropertyType,
    options: (p.options ?? []) as SelectOption[],
  };
}

function mapItemFromDb(item: DbItem): DatabaseItem {
  return {
    id: item.id,
    name: item.name,
    content: item.content ?? '',
    properties: (item.properties ?? {}) as Record<string, unknown>,
    createdAt: new Date(item.created_at),
    updatedAt: new Date(item.updated_at),
  };
}

function mapViewFromDb(view: DbView): { view: DatabaseView; hadDuplicates: boolean } {
  const columnOrder = view.column_order ?? [];
  // Deduplicate columnOrder to fix any corrupted data
  const seen = new Set<string>();
  const deduplicatedOrder = columnOrder.filter(colId => {
    if (seen.has(colId)) return false;
    seen.add(colId);
    return true;
  });
  const hadDuplicates = deduplicatedOrder.length !== columnOrder.length;

  return {
    view: {
      id: view.id,
      name: view.name,
      filters: (view.filters ?? []) as FilterCondition[],
      sorts: (view.sorts ?? []) as SortCondition[],
      groupBy: view.group_by as GroupCondition | null,
      columnOrder: deduplicatedOrder,
    },
    hadDuplicates,
  };
}

export const databaseService = {
  // Fetch complete database with all related data
  async getDatabase(id: string): Promise<Database | null> {
    const { data: db, error: dbError } = await supabase
      .from('databases')
      .select('*')
      .eq('id', id)
      .single();

    if (dbError || !db) return null;

    const [propertiesRes, itemsRes, viewsRes] = await Promise.all([
      supabase.from('properties').select('*').eq('database_id', id).order('position'),
      supabase.from('items').select('*').eq('database_id', id),
      supabase.from('views').select('*').eq('database_id', id).order('position'),
    ]);

    const dbTyped = db as DbDatabase;
    const properties = (propertiesRes.data ?? []) as DbProperty[];
    const items = (itemsRes.data ?? []) as DbItem[];
    const views = (viewsRes.data ?? []) as DbView[];

    // Map views and check for duplicates that need fixing
    const mappedViews = views.map(mapViewFromDb);
    const viewsToFix = mappedViews.filter(v => v.hadDuplicates);

    // Persist deduplicated columnOrder for any views that had duplicates
    if (viewsToFix.length > 0) {
      console.log(`Fixing ${viewsToFix.length} view(s) with duplicate columnOrder entries`);
      await Promise.all(
        viewsToFix.map(({ view }) =>
          supabase.from('views').update({ column_order: view.columnOrder }).eq('id', view.id)
        )
      );
    }

    return {
      id: dbTyped.id,
      name: dbTyped.name,
      description: dbTyped.description ?? '',
      nameColumnLabel: dbTyped.name_column_label ?? 'Name',
      columnWidths: (dbTyped.column_widths ?? {}) as Record<string, number>,
      activeViewId: dbTyped.active_view_id ?? views[0]?.id ?? '',
      backupGistId: dbTyped.backup_gist_id ?? null,
      properties: properties.map(mapPropertyFromDb),
      items: items.map(mapItemFromDb),
      views: mappedViews.map(v => v.view),
    };
  },

  // Get first database (for single-database mode)
  async getFirstDatabase(): Promise<Database | null> {
    const { data, error } = await supabase
      .from('databases')
      .select('id')
      .limit(1)
      .single();

    if (error || !data) return null;
    return this.getDatabase(data.id);
  },

  // Create a new database with initial data
  async createDatabase(data: Omit<Database, 'id'>): Promise<string | null> {
    // Insert database record
    const { data: db, error: dbError } = await supabase
      .from('databases')
      .insert({
        name: data.name,
        description: data.description,
        name_column_label: data.nameColumnLabel,
        column_widths: data.columnWidths,
      })
      .select('id')
      .single();

    if (dbError || !db) {
      console.error('Failed to create database:', dbError);
      return null;
    }

    const databaseId = db.id;

    // Insert properties
    if (data.properties.length > 0) {
      const propertiesData = data.properties.map((p, index) => ({
        id: p.id,
        database_id: databaseId,
        name: p.name,
        type: p.type,
        options: p.options ?? [],
        position: index,
      }));

      const { error: propError } = await supabase.from('properties').insert(propertiesData);
      if (propError) console.error('Failed to insert properties:', propError);
    }

    // Insert items
    if (data.items.length > 0) {
      const itemsData = data.items.map((item) => ({
        id: item.id,
        database_id: databaseId,
        name: item.name,
        content: item.content,
        properties: item.properties,
      }));

      const { error: itemError } = await supabase.from('items').insert(itemsData);
      if (itemError) console.error('Failed to insert items:', itemError);
    }

    // Insert views
    if (data.views.length > 0) {
      const viewsData = data.views.map((view, index) => ({
        id: view.id,
        database_id: databaseId,
        name: view.name,
        filters: view.filters,
        sorts: view.sorts,
        group_by: view.groupBy,
        column_order: view.columnOrder,
        position: index,
      }));

      const { error: viewError } = await supabase.from('views').insert(viewsData);
      if (viewError) console.error('Failed to insert views:', viewError);

      // Set active view
      await supabase
        .from('databases')
        .update({ active_view_id: data.views[0].id })
        .eq('id', databaseId);
    }

    return databaseId;
  },

  // Database metadata updates
  async updateDatabaseMeta(id: string, updates: Partial<Pick<Database, 'name' | 'description' | 'nameColumnLabel' | 'columnWidths' | 'activeViewId' | 'backupGistId'>>) {
    const dbUpdates: Partial<DbDatabase> = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.description !== undefined) dbUpdates.description = updates.description;
    if (updates.nameColumnLabel !== undefined) dbUpdates.name_column_label = updates.nameColumnLabel;
    if (updates.columnWidths !== undefined) dbUpdates.column_widths = updates.columnWidths;
    if (updates.activeViewId !== undefined) dbUpdates.active_view_id = updates.activeViewId;
    if (updates.backupGistId !== undefined) dbUpdates.backup_gist_id = updates.backupGistId;

    return supabase.from('databases').update(dbUpdates).eq('id', id);
  },

  // Item operations
  async createItem(databaseId: string, item: Partial<DatabaseItem>) {
    return supabase
      .from('items')
      .insert({
        id: item.id,
        database_id: databaseId,
        name: item.name ?? 'Untitled',
        content: item.content ?? '',
        properties: item.properties ?? {},
      })
      .select()
      .single();
  },

  async updateItem(id: string, updates: Partial<DatabaseItem>) {
    const dbUpdates: Record<string, unknown> = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.content !== undefined) dbUpdates.content = updates.content;
    if (updates.properties !== undefined) dbUpdates.properties = updates.properties;

    return supabase.from('items').update(dbUpdates).eq('id', id);
  },

  async deleteItem(id: string) {
    return supabase.from('items').delete().eq('id', id);
  },

  // Property operations
  async createProperty(databaseId: string, property: Property, position: number) {
    return supabase
      .from('properties')
      .insert({
        id: property.id,
        database_id: databaseId,
        name: property.name,
        type: property.type,
        options: property.options ?? [],
        position,
      })
      .select()
      .single();
  },

  async updateProperty(id: string, updates: Partial<Property>) {
    const dbUpdates: Record<string, unknown> = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.type !== undefined) dbUpdates.type = updates.type;
    if (updates.options !== undefined) dbUpdates.options = updates.options;

    return supabase.from('properties').update(dbUpdates).eq('id', id);
  },

  async deleteProperty(id: string) {
    return supabase.from('properties').delete().eq('id', id);
  },

  // View operations
  async createView(databaseId: string, view: DatabaseView, position: number) {
    return supabase
      .from('views')
      .insert({
        id: view.id,
        database_id: databaseId,
        name: view.name,
        filters: view.filters,
        sorts: view.sorts,
        group_by: view.groupBy,
        column_order: view.columnOrder,
        position,
      })
      .select()
      .single();
  },

  async updateView(id: string, updates: Partial<DatabaseView>) {
    const dbUpdates: Record<string, unknown> = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.filters !== undefined) dbUpdates.filters = updates.filters;
    if (updates.sorts !== undefined) dbUpdates.sorts = updates.sorts;
    if (updates.groupBy !== undefined) dbUpdates.group_by = updates.groupBy;
    if (updates.columnOrder !== undefined) dbUpdates.column_order = updates.columnOrder;

    return supabase.from('views').update(dbUpdates).eq('id', id);
  },

  async deleteView(id: string) {
    return supabase.from('views').delete().eq('id', id);
  },

  // Batch update item properties (for when a property is deleted)
  async removePropertyFromAllItems(databaseId: string, propertyId: string) {
    // Fetch all items
    const { data: items } = await supabase
      .from('items')
      .select('id, properties')
      .eq('database_id', databaseId);

    if (!items) return;

    // Update each item to remove the property
    const updates = items.map((item) => {
      const properties = (item.properties ?? {}) as Record<string, unknown>;
      delete properties[propertyId];
      return supabase.from('items').update({ properties }).eq('id', item.id);
    });

    await Promise.all(updates);
  },

  // Remove select option value from all items
  async removeSelectOptionFromItems(databaseId: string, propertyId: string, optionId: string) {
    const { data: items } = await supabase
      .from('items')
      .select('id, properties')
      .eq('database_id', databaseId);

    if (!items) return;

    const updates = items
      .filter((item) => {
        const properties = (item.properties ?? {}) as Record<string, unknown>;
        const value = properties[propertyId];
        if (Array.isArray(value)) return value.includes(optionId);
        return value === optionId;
      })
      .map((item) => {
        const properties = (item.properties ?? {}) as Record<string, unknown>;
        const value = properties[propertyId];
        if (Array.isArray(value)) {
          properties[propertyId] = value.filter((v) => v !== optionId);
        } else if (value === optionId) {
          properties[propertyId] = null;
        }
        return supabase.from('items').update({ properties }).eq('id', item.id);
      });

    await Promise.all(updates);
  },
};
