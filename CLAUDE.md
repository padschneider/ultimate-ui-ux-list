# Project Overview

A Notion-like database table view clone built with React, TypeScript, and shadcn/ui.

## Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 + shadcn/ui (modern-minimal theme from tweakcn)
- **Rich Text**: Tiptap editor
- **State**: React Context API

## Project Structure

```
src/
├── components/
│   ├── database/           # Main feature components
│   │   ├── database-table.tsx    # Main table component with add item/property
│   │   ├── cell-renderer.tsx     # Renders cells based on property type
│   │   ├── property-header.tsx   # Column header with edit/delete property
│   │   ├── view-controls.tsx     # Filter, sort, group controls
│   │   ├── item-sidebar.tsx      # Detail sidebar with rich text editor
│   │   ├── rich-text-editor.tsx  # Tiptap editor wrapper
│   │   └── index.ts              # Barrel export
│   └── ui/                 # shadcn/ui components (auto-generated)
├── store/
│   └── database-context.tsx      # State management for database
├── types/
│   └── database.ts               # TypeScript types and constants
├── lib/
│   └── utils.ts                  # Utility functions (cn helper)
├── App.tsx                       # Root component
└── index.css                     # Tailwind + Tiptap styles
```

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
  id, name, properties[], items[], filters[], sorts[], groupBy
}
```

## State Management (src/store/database-context.tsx)

The `useDatabase()` hook provides:

**Item operations**: `addItem`, `updateItem`, `deleteItem`, `updateItemProperty`
**Property operations**: `addProperty`, `updateProperty`, `deleteProperty`, `addSelectOption`, `removeSelectOption`
**View operations**: `setFilters`, `addFilter`, `removeFilter`, `setSorts`, `addSort`, `removeSort`, `setGroupBy`
**Computed**: `getFilteredAndSortedItems()`, `getGroupedItems()`

## Features

1. **Table View** - Items as rows, properties as columns
2. **Inline Editing** - Click cells to edit values
3. **Property Types** - Text, number, select, multi-select, date, checkbox, URL
4. **Filter** - Multiple filters with operators (equals, contains, is_empty, etc.)
5. **Sort** - Multi-column sorting (asc/desc)
6. **Group** - Group by any property
7. **Item Sidebar** - Rich text content + all properties

## Commands

```bash
npm run dev      # Start dev server (port 5173)
npm run build    # Type-check + build
npm run preview  # Preview production build
```

## Adding shadcn Components

```bash
npx shadcn@latest add <component-name>
```

Components are added to `src/components/ui/`.
