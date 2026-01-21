import { useState } from 'react';
import { Plus, MoreHorizontal, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useDatabase } from '@/store/database-context';
import { PropertyHeader } from './property-header';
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

export function DatabaseTable() {
  const { database, addItem, updateItemProperty, deleteItem, addProperty, getGroupedItems } = useDatabase();
  const [selectedItem, setSelectedItem] = useState<DatabaseItem | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addPropertyOpen, setAddPropertyOpen] = useState(false);
  const [newPropertyName, setNewPropertyName] = useState('');
  const [newPropertyType, setNewPropertyType] = useState<PropertyType>('text');
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());

  const groupedItems = getGroupedItems();
  const isGrouped = database.groupBy !== null;

  const handleAddProperty = () => {
    if (newPropertyName.trim()) {
      addProperty(newPropertyName.trim(), newPropertyType);
      setNewPropertyName('');
      setNewPropertyType('text');
      setAddPropertyOpen(false);
    }
  };

  const handleItemClick = (item: DatabaseItem) => {
    setSelectedItem(item);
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

  const renderTableContent = (items: DatabaseItem[]) => (
    <>
      {items.map((item) => (
        <TableRow key={item.id} className="group">
          {/* Name column */}
          <TableCell className="font-medium min-w-[200px]">
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover:opacity-100"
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
              <button
                className="text-left hover:underline cursor-pointer truncate"
                onClick={() => handleItemClick(item)}
              >
                {item.name || 'Untitled'}
              </button>
            </div>
          </TableCell>

          {/* Property columns */}
          {database.properties.map((property) => (
            <TableCell key={property.id} className="min-w-[150px]">
              <CellRenderer
                property={property}
                value={item.properties[property.id]}
                onChange={(value) => updateItemProperty(item.id, property.id, value)}
              />
            </TableCell>
          ))}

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
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[200px] bg-muted/50">Name</TableHead>
                {database.properties.map((property) => (
                  <TableHead key={property.id} className="min-w-[150px] bg-muted/50 group">
                    <PropertyHeader property={property} />
                  </TableHead>
                ))}
                <TableHead className="w-10 bg-muted/50">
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
                    colSpan={database.properties.length + 2}
                  >
                    {renderTableContent(items)}
                  </GroupSection>
                ))
              ) : (
                renderTableContent(Array.from(groupedItems.values()).flat())
              )}

              {/* Add new row */}
              <TableRow>
                <TableCell colSpan={database.properties.length + 2}>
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
          if (!open) setSelectedItem(null);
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
      <TableRow className="bg-muted/30 hover:bg-muted/40">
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
