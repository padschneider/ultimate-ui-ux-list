import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database table types (matching our schema)
export interface DbDatabase {
  id: string;
  name: string;
  description: string | null;
  name_column_label: string | null;
  column_widths: Record<string, number> | null;
  active_view_id: string | null;
  backup_gist_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbProperty {
  id: string;
  database_id: string;
  name: string;
  type: string;
  options: Array<{ id: string; label: string; color: string }> | null;
  position: number;
  created_at: string;
  updated_at: string;
}

export interface DbItem {
  id: string;
  database_id: string;
  name: string;
  content: string | null;
  properties: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface DbView {
  id: string;
  database_id: string;
  name: string;
  filters: Array<{ propertyId: string; operator: string; value: unknown }> | null;
  sorts: Array<{ propertyId: string; direction: string }> | null;
  group_by: { propertyId: string } | null;
  column_order: string[] | null;
  position: number;
  created_at: string;
  updated_at: string;
}
