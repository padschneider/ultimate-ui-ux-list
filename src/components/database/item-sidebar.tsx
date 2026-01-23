import { useState, useEffect, useRef } from 'react';
import { X, Trash2, Hash, Type, Calendar, CheckSquare, Link, List, ListChecks } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader } from '@/components/ui/sheet';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useDatabase } from '@/store/database-context';
import { RichTextEditor } from './rich-text-editor';
import { CellRenderer } from './cell-renderer';
import type { DatabaseItem, PropertyType } from '@/types/database';

const PROPERTY_TYPE_ICONS: Record<PropertyType, React.ReactNode> = {
  text: <Type className="h-4 w-4 text-muted-foreground" />,
  number: <Hash className="h-4 w-4 text-muted-foreground" />,
  select: <List className="h-4 w-4 text-muted-foreground" />,
  'multi-select': <ListChecks className="h-4 w-4 text-muted-foreground" />,
  date: <Calendar className="h-4 w-4 text-muted-foreground" />,
  checkbox: <CheckSquare className="h-4 w-4 text-muted-foreground" />,
  url: <Link className="h-4 w-4 text-muted-foreground" />,
};

interface ItemSidebarProps {
  item: DatabaseItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ItemSidebar({ item, open, onOpenChange }: ItemSidebarProps) {
  const { database, updateItem, updateItemProperty, deleteItem } = useDatabase();
  const [name, setName] = useState(item?.name || '');
  const displayedItemRef = useRef<DatabaseItem | null>(item);

  // Keep the displayed item until the sheet fully closes
  if (item) {
    displayedItemRef.current = item;
  }

  const displayedItem = displayedItemRef.current;

  useEffect(() => {
    setName(item?.name || '');
  }, [item]);

  if (!displayedItem) return null;

  const handleNameChange = () => {
    if (name && name !== displayedItem.name) {
      updateItem(displayedItem.id, { name });
    }
  };

  const handleContentChange = (content: string) => {
    updateItem(displayedItem.id, { content });
  };

  const handleDelete = () => {
    deleteItem(displayedItem.id);
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className="w-full sm:max-w-xl p-0 gap-0 [&>button]:hidden"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <SheetHeader className="px-6 py-4 border-b flex-shrink-0">
          <div className="flex items-center justify-between">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={handleNameChange}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleNameChange();
              }}
              className="text-xl font-semibold border-0 p-0 h-auto focus-visible:ring-0 shadow-none"
              placeholder="Untitled"
            />
            <div className="flex items-center gap-1">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete item?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete "{displayedItem.name}". This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onOpenChange(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </SheetHeader>

        <div className="flex-1 min-h-0 overflow-y-auto">
          <div className="px-6 py-4 space-y-6">
            {/* Properties Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">Properties</h3>
              <div className="space-y-2">
                {database.properties.map((property) => (
                  <div key={property.id} className="flex items-start gap-3">
                    <div className="flex items-center gap-2 w-32 flex-shrink-0 pt-1">
                      {PROPERTY_TYPE_ICONS[property.type]}
                      <span className="text-sm text-muted-foreground truncate">{property.name}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <CellRenderer
                        property={property}
                        value={displayedItem.properties[property.id]}
                        onChange={(value) => updateItemProperty(displayedItem.id, property.id, value)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Content Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">Content</h3>
              <RichTextEditor
                content={displayedItem.content}
                onChange={handleContentChange}
                placeholder="Add notes, details, or any additional information..."
              />
            </div>

            {/* Metadata */}
            <div className="text-xs text-muted-foreground space-y-1">
              <p>Created: {new Date(displayedItem.createdAt).toLocaleString()}</p>
              <p>Updated: {new Date(displayedItem.updatedAt).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
