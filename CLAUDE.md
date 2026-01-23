# Project Overview

A Notion-like database table view clone built with React, TypeScript, and shadcn/ui with Supabase backend for real-time collaboration.

**Repository**: https://github.com/padschneider/ultimate-ui-ux-list

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 7
- **Styling**: Tailwind CSS v4 + shadcn/ui (New York style)
- **Rich Text**: Tiptap editor
- **Backend**: Supabase (PostgreSQL + Realtime + Storage)
- **State**: React Context API with optimistic updates
- **Hosting**: Vercel

## Project Structure

```
src/
├── components/
│   ├── database/           # Main feature components
│   │   ├── database-table.tsx    # Main table component with add item/property
│   │   ├── cell-renderer.tsx     # Renders cells based on property type
│   │   ├── property-header.tsx   # Column header with edit/delete property
│   │   ├── view-controls.tsx     # Filter, sort, group controls
│   │   ├── view-tabs.tsx         # View switching tabs
│   │   ├── item-sidebar.tsx      # Detail sidebar with rich text editor
│   │   ├── rich-text-editor.tsx  # Tiptap editor wrapper
│   │   ├── name-header.tsx       # Name column header
│   │   └── index.ts              # Barrel export
│   └── ui/                 # shadcn/ui components (auto-generated)
├── store/
│   └── database-context.tsx      # State management (~1250 lines)
├── services/
│   ├── database-service.ts       # Supabase CRUD operations
│   └── github-backup.ts          # Automatic GitHub Gist backups
├── lib/
│   ├── supabase.ts               # Supabase client + TypeScript interfaces
│   └── utils.ts                  # Utility functions (cn helper)
├── types/
│   └── database.ts               # TypeScript types and constants
├── data/
│   └── imported-database.ts      # Initial seed data
├── App.tsx                       # Root component
├── main.tsx                      # Entry point
└── index.css                     # Tailwind + custom styles

scripts/                    # Node.js migration utilities
├── migrate-images-to-supabase.ts
├── import-notion.ts
└── ...

content/                    # Backups and exports
└── database-backup.json
```

## Environment Variables

Create `.env.local` with:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_GITHUB_BACKUP_TOKEN=               # Optional: GitHub PAT with 'gist' scope
```

## Supabase Database Schema

### Tables

**databases** - Main database metadata
- id, name, description, name_column_label, column_widths, active_view_id, backup_gist_id

**properties** - Column definitions
- id, database_id, name, type, options (JSONB), position

**items** - Data rows
- id, database_id, name, content (HTML), properties (JSONB)

**views** - Saved view configurations
- id, database_id, name, filters (JSONB), sorts (JSONB), group_by (JSONB), column_order

### Storage

- **Bucket**: `images` (public) - stores uploaded images
- Images can be pasted directly into rich text editor

## Key Types (src/types/database.ts)

```typescript
PropertyType = 'text' | 'number' | 'select' | 'multi-select' | 'date' | 'checkbox' | 'url'

Property {
  id, name, type, options?: SelectOption[]
}

DatabaseItem {
  id, name, content (HTML), properties: Record<string, unknown>, createdAt, updatedAt
}

Database {
  id, name, description, properties[], items[], views[], activeViewId,
  nameColumnLabel, columnWidths, backupGistId
}

DatabaseView {
  id, name, filters[], sorts[], groupBy, columnOrder[]
}
```

## State Management (src/store/database-context.tsx)

The `useDatabase()` hook provides:

**Item operations**: `addItem`, `updateItem`, `deleteItem`, `updateItemProperty`
**Property operations**: `addProperty`, `updateProperty`, `deleteProperty`, `addSelectOption`, `removeSelectOption`, `updateSelectOption`
**View operations**: `addView`, `deleteView`, `renameView`, `setActiveView`, `duplicateView`
**Filter/Sort/Group**: `setFilters`, `addFilter`, `removeFilter`, `setSorts`, `addSort`, `removeSort`, `setGroupBy`
**Database metadata**: `setDatabaseName`, `setDatabaseDescription`, `setNameColumnLabel`, `setColumnWidth`, `reorderColumns`
**Computed**: `getFilteredAndSortedItems()`, `getGroupedItems()`

### Architectural Patterns

- **Optimistic Updates**: UI updates immediately, then persists to Supabase
- **Real-time Sync**: WebSocket subscriptions for live cross-client updates
- **Cross-tab Sync**: Visibility change detection refreshes data
- **Debounced Backups**: 3-second delay, 5-second minimum interval

## Features

1. **Table View** - Items as rows, properties as columns
2. **Inline Editing** - Click cells to edit values
3. **Property Types** - Text, number, select, multi-select, date, checkbox, URL
4. **Filter** - Multiple filters with operators (equals, contains, is_empty, etc.)
5. **Sort** - Multi-column sorting (asc/desc)
6. **Group** - Group by any property
7. **Multiple Views** - Save different view configurations
8. **Item Sidebar** - Rich text content + all properties
9. **Real-time Collaboration** - Changes sync across clients instantly
10. **Automatic Backups** - GitHub Gist backups on every change
11. **Image Upload** - Paste images directly into editor

## Commands

```bash
npm run dev           # Start dev server (port 5173)
npm run build         # Type-check + build
npm run preview       # Preview production build
npm run lint          # Run ESLint
npm run migrate-images  # Migrate local images to Supabase Storage
```

## Deployment

**Hosting**: Vercel (connected to GitHub main branch)
- Auto-deploys on push to main
- Build command: `tsc -b && vite build`
- Output: `dist/` directory

## Adding shadcn Components

```bash
npx shadcn@latest add <component-name>
```

Components are added to `src/components/ui/`.

## Backup System

See [BACKUP.md](./BACKUP.md) for GitHub Gist backup setup instructions.

- Automatic backups to private GitHub Gist
- Debounced to prevent rate limiting
- Full revision history via GitHub
- Gist ID stored in Supabase database
