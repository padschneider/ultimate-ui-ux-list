import { useState, useRef, useCallback, useMemo } from 'react';
import { Plus, MoreHorizontal, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useDatabase } from '@/store/database-context';
import { PropertyHeader } from './property-header';
import { NameHeader } from './name-header';
import { CellRenderer } from './cell-renderer';
import { ViewControls } from './view-controls';
import { ItemSidebar } from './item-sidebar';
import type { DatabaseItem, PropertyType } from '@/types/database';

const PROPERTY_TYPES: { value: PropertyType; label: string }[] = [
  { value: 'text', label: 'Text' },
  { value: 'number', label: 'Number' },
  { value: 'select', label: 'Select' },
  { value: 'multi-select', label: 'Multi-select' },
  { value: 'date', label: 'Date' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'url', label: 'URL' },
];

const DEFAULT_NAME_WIDTH = 250;
const DEFAULT_COLUMN_WIDTH = 180;
const MIN_COLUMN_WIDTH = 100;

export function DatabaseTable() {
  const { database, addItem, updateItemProperty, deleteItem, addProperty, reorderColumns, setNameColumnLabel, setColumnWidth, getGroupedItems } = useDatabase();
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Look up the current item from database to get fresh data
  const selectedItem = selectedItemId ? database.items.find(item => item.id === selectedItemId) ?? null : null;
  const [addPropertyOpen, setAddPropertyOpen] = useState(false);
  const [newPropertyName, setNewPropertyName] = useState('');
  const [newPropertyType, setNewPropertyType] = useState<PropertyType>('text');
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());
  const [draggedColumnIndex, setDraggedColumnIndex] = useState<number | null>(null);
  const [dragOverColumnIndex, setDragOverColumnIndex] = useState<number | null>(null);
  const resizingRef = useRef<{ columnId: string; startX: number; startWidth: number } | null>(null);

  const groupedItems = getGroupedItems();
  const isGrouped = database.groupBy !== null;

  // Get ordered columns from columnOrder
  const orderedColumns = useMemo(() => {
    return database.columnOrder.map(colId => {
      if (colId === 'name') {
        return { id: 'name', type: 'name' as const };
      }
      const property = database.properties.find(p => p.id === colId);
      return property ? { id: colId, type: 'property' as const, property } : null;
    }).filter(Boolean) as ({ id: string; type: 'name' } | { id: string; type: 'property'; property: typeof database.properties[0] })[];
  }, [database.columnOrder, database.properties]);

  const getColumnWidth = (columnId: string, isName = false) => {
    return database.columnWidths[columnId] ?? (isName ? DEFAULT_NAME_WIDTH : DEFAULT_COLUMN_WIDTH);
  };

  const handleResizeStart = useCallback((e: React.MouseEvent, columnId: string, isName = false) => {
    e.preventDefault();
    const startWidth = database.columnWidths[columnId] ?? (isName ? DEFAULT_NAME_WIDTH : DEFAULT_COLUMN_WIDTH);
    resizingRef.current = { columnId, startX: e.clientX, startWidth };

    const handleMouseMove = (e: MouseEvent) => {
      if (!resizingRef.current) return;
      const delta = e.clientX - resizingRef.current.startX;
      const newWidth = Math.max(MIN_COLUMN_WIDTH, resizingRef.current.startWidth + delta);
      setColumnWidth(resizingRef.current.columnId, newWidth);
    };

    const handleMouseUp = () => {
      resizingRef.current = null;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }, [database.columnWidths, setColumnWidth]);

  const handleAddProperty = () => {
    if (newPropertyName.trim()) {
      addProperty(newPropertyName.trim(), newPropertyType);
      setNewPropertyName('');
      setNewPropertyType('text');
      setAddPropertyOpen(false);
    }
  };

  const handleItemClick = (item: DatabaseItem) => {
    setSelectedItemId(item.id);
    setSidebarOpen(true);
  };

  const toggleGroup = (groupName: string) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupName)) {
        next.delete(groupName);
      } else {
        next.add(groupName);
      }
      return next;
    });
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedColumnIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(index));
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedColumnIndex !== null && draggedColumnIndex !== index) {
      setDragOverColumnIndex(index);
    }
  };

  const handleDragLeave = () => {
    setDragOverColumnIndex(null);
  };

  const handleDrop = (e: React.DragEvent, toIndex: number) => {
    e.preventDefault();
    if (draggedColumnIndex !== null && draggedColumnIndex !== toIndex) {
      reorderColumns(draggedColumnIndex, toIndex);
    }
    setDraggedColumnIndex(null);
    setDragOverColumnIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedColumnIndex(null);
    setDragOverColumnIndex(null);
  };

  const renderTableContent = (items: DatabaseItem[]) => (
    <>
      {items.map((item) => (
        <TableRow key={item.id} className="group">
          {/* Render columns based on columnOrder */}
          {orderedColumns.map((col) => {
            if (col.type === 'name') {
              return (
                <TableCell
                  key="name"
                  className="font-medium"
                  style={{ width: getColumnWidth('name', true), minWidth: getColumnWidth('name', true), maxWidth: getColumnWidth('name', true) }}
                >
                  <div className="flex items-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 shrink-0 opacity-0 group-hover:opacity-100"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        <DropdownMenuItem onClick={() => handleItemClick(item)}>
                          Open
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={() => deleteItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <HoverCard openDelay={300} closeDelay={100}>
                      <HoverCardTrigger asChild>
                        <button
                          className="text-left hover:underline cursor-pointer truncate"
                          onClick={() => handleItemClick(item)}
                        >
                          {item.name || 'Untitled'}
                        </button>
                      </HoverCardTrigger>
                      <HoverCardContent className="w-80 max-h-48 overflow-hidden" side="right" align="start">
                        <div className="space-y-2">
                          <p className="text-sm font-medium">{item.name || 'Untitled'}</p>
                          {item.content ? (
                            <div
                              className="text-sm text-muted-foreground prose prose-sm max-w-none line-clamp-6 [&>*]:my-1"
                              dangerouslySetInnerHTML={{ __html: item.content }}
                            />
                          ) : (
                            <p className="text-sm text-muted-foreground italic">No content</p>
                          )}
                        </div>
                      </HoverCardContent>
                    </HoverCard>
                  </div>
                </TableCell>
              );
            } else {
              const property = col.property;
              return (
                <TableCell
                  key={property.id}
                  style={{ width: getColumnWidth(property.id), minWidth: getColumnWidth(property.id), maxWidth: getColumnWidth(property.id) }}
                >
                  <CellRenderer
                    property={property}
                    value={item.properties[property.id]}
                    onChange={(value) => updateItemProperty(item.id, property.id, value)}
                  />
                </TableCell>
              );
            }
          })}

          {/* Empty cell for add property column */}
          <TableCell className="w-10" />
        </TableRow>
      ))}
    </>
  );

  return (
    <div className="space-y-4">
      {/* View Controls */}
      <ViewControls />

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <div className="overflow-auto max-h-[calc(100vh-200px)]">
          <Table className="w-full table-fixed">
            <TableHeader className="sticky top-0 z-20 bg-muted">
              <TableRow className="bg-muted shadow-[0_1px_0_0_var(--color-border)]">
                {orderedColumns.map((col, index) => {
                  const isDragging = draggedColumnIndex === index;
                  const isDragOver = dragOverColumnIndex === index;

                  if (col.type === 'name') {
                    return (
                      <TableHead
                        key="name"
                        className={`bg-muted relative group ${isDragging ? 'opacity-50' : ''} ${isDragOver ? 'border-l-2 border-primary' : ''}`}
                        style={{ width: getColumnWidth('name', true), minWidth: getColumnWidth('name', true) }}
                        draggable
                        onDragStart={(e) => handleDragStart(e, index)}
                        onDragOver={(e) => handleDragOver(e, index)}
                        onDragLeave={handleDragLeave}
                        onDrop={(e) => handleDrop(e, index)}
                        onDragEnd={handleDragEnd}
                      >
                        <NameHeader
                          name={database.nameColumnLabel}
                          onNameChange={setNameColumnLabel}
                        />
                        <div
                          className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-primary/50 active:bg-primary"
                          onMouseDown={(e) => handleResizeStart(e, 'name', true)}
                        />
                      </TableHead>
                    );
                  } else {
                    const property = col.property;
                    return (
                      <TableHead
                        key={property.id}
                        className={`bg-muted relative group ${isDragging ? 'opacity-50' : ''} ${isDragOver ? 'border-l-2 border-primary' : ''}`}
                        style={{ width: getColumnWidth(property.id), minWidth: getColumnWidth(property.id) }}
                        draggable
                        onDragStart={(e) => handleDragStart(e, index)}
                        onDragOver={(e) => handleDragOver(e, index)}
                        onDragLeave={handleDragLeave}
                        onDrop={(e) => handleDrop(e, index)}
                        onDragEnd={handleDragEnd}
                      >
                        <PropertyHeader property={property} />
                        <div
                          className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-primary/50 active:bg-primary"
                          onMouseDown={(e) => handleResizeStart(e, property.id)}
                        />
                      </TableHead>
                    );
                  }
                })}
                <TableHead className="w-10 bg-muted">
                  <Popover open={addPropertyOpen} onOpenChange={setAddPropertyOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-64 p-3" align="end">
                      <div className="space-y-3">
                        <h4 className="text-sm font-medium">Add property</h4>
                        <Input
                          placeholder="Property name"
                          value={newPropertyName}
                          onChange={(e) => setNewPropertyName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleAddProperty();
                          }}
                          className="h-8"
                        />
                        <Select value={newPropertyType} onValueChange={(v) => setNewPropertyType(v as PropertyType)}>
                          <SelectTrigger className="h-8">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {PROPERTY_TYPES.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button size="sm" className="w-full" onClick={handleAddProperty}>
                          Add property
                        </Button>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isGrouped ? (
                Array.from(groupedItems.entries()).map(([groupName, items]) => (
                  <GroupSection
                    key={groupName}
                    groupName={groupName}
                    items={items}
                    isCollapsed={collapsedGroups.has(groupName)}
                    onToggle={() => toggleGroup(groupName)}
                    colSpan={orderedColumns.length + 1}
                  >
                    {renderTableContent(items)}
                  </GroupSection>
                ))
              ) : (
                renderTableContent(Array.from(groupedItems.values()).flat())
              )}

              {/* Add new row */}
              <TableRow>
                <TableCell colSpan={orderedColumns.length + 1}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-muted-foreground hover:text-foreground"
                    onClick={() => addItem()}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    New
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Item Sidebar */}
      <ItemSidebar
        item={selectedItem}
        open={sidebarOpen}
        onOpenChange={(open) => {
          setSidebarOpen(open);
          if (!open) setSelectedItemId(null);
        }}
      />
    </div>
  );
}

function GroupSection({
  groupName,
  items,
  isCollapsed,
  onToggle,
  colSpan,
  children,
}: {
  groupName: string;
  items: DatabaseItem[];
  isCollapsed: boolean;
  onToggle: () => void;
  colSpan: number;
  children: React.ReactNode;
}) {
  return (
    <>
      <TableRow className="bg-muted hover:bg-muted sticky top-10 z-10 border-b-0 shadow-[0_1px_0_0_var(--color-border)]">
        <TableCell colSpan={colSpan}>
          <button
            className="flex items-center gap-2 font-medium text-sm w-full text-left"
            onClick={onToggle}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
            {groupName}
            <span className="text-muted-foreground font-normal">({items.length})</span>
          </button>
        </TableCell>
      </TableRow>
      {!isCollapsed && children}
    </>
  );
}
