import { useState } from 'react';
import { Hash, Type, Calendar, CheckSquare, Link, List, ListChecks, Trash2 } from 'lucide-react';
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
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useDatabase } from '@/store/database-context';
import type { Property, PropertyType } from '@/types/database';

const PROPERTY_TYPE_ICONS: Record<PropertyType, React.ReactNode> = {
  text: <Type className="h-4 w-4" />,
  number: <Hash className="h-4 w-4" />,
  select: <List className="h-4 w-4" />,
  'multi-select': <ListChecks className="h-4 w-4" />,
  date: <Calendar className="h-4 w-4" />,
  checkbox: <CheckSquare className="h-4 w-4" />,
  url: <Link className="h-4 w-4" />,
};

const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  text: 'Text',
  number: 'Number',
  select: 'Select',
  'multi-select': 'Multi-select',
  date: 'Date',
  checkbox: 'Checkbox',
  url: 'URL',
};

interface PropertyHeaderProps {
  property: Property;
}

export function PropertyHeader({ property }: PropertyHeaderProps) {
  const { updateProperty, deleteProperty, addSelectOption, removeSelectOption, updateSelectOption } = useDatabase();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(property.name);
  const [newOptionLabel, setNewOptionLabel] = useState('');

  const handleNameChange = () => {
    if (name && name !== property.name) {
      updateProperty(property.id, { name });
    }
  };

  const handleTypeChange = (type: PropertyType) => {
    updateProperty(property.id, {
      type,
      options: type === 'select' || type === 'multi-select' ? property.options || [] : undefined,
    });
  };

  const handleAddOption = () => {
    if (newOptionLabel.trim()) {
      addSelectOption(property.id, newOptionLabel.trim());
      setNewOptionLabel('');
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className="h-8 px-2 font-normal justify-start gap-2 w-full"
        >
          {PROPERTY_TYPE_ICONS[property.type]}
          <span className="truncate">{property.name}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-3" align="start">
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Property name</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={handleNameChange}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleNameChange();
              }}
              className="h-8"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Property type</label>
            <Select value={property.type} onValueChange={handleTypeChange}>
              <SelectTrigger className="h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(PROPERTY_TYPE_LABELS) as PropertyType[]).map((type) => (
                  <SelectItem key={type} value={type}>
                    <div className="flex items-center gap-2">
                      {PROPERTY_TYPE_ICONS[type]}
                      {PROPERTY_TYPE_LABELS[type]}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {(property.type === 'select' || property.type === 'multi-select') && (
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Options</label>
              <div className="space-y-1 max-h-32 overflow-auto">
                {property.options?.map((option) => (
                  <div
                    key={option.id}
                    className="flex items-center justify-between px-2 py-1 rounded bg-muted/50 gap-1"
                  >
                    <Input
                      defaultValue={option.label}
                      className="h-6 text-sm px-1 flex-1"
                      onBlur={(e) => {
                        const newLabel = e.target.value.trim();
                        if (newLabel && newLabel !== option.label) {
                          updateSelectOption(property.id, option.id, newLabel);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.currentTarget.blur();
                        }
                      }}
                    />
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-5 w-5 flex-shrink-0"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete option</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete "{option.label}"? This will remove the option from all items using it.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => removeSelectOption(property.id, option.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                ))}
              </div>
              <div className="flex gap-1">
                <Input
                  placeholder="Add option..."
                  value={newOptionLabel}
                  onChange={(e) => setNewOptionLabel(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddOption();
                  }}
                  className="h-7 text-sm"
                />
                <Button size="sm" className="h-7 px-2" onClick={handleAddOption}>
                  Add
                </Button>
              </div>
            </div>
          )}

          <Separator />

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete property
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete property</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete "{property.name}"? This will remove the property and all its values from every item.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    deleteProperty(property.id);
                    setOpen(false);
                  }}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </PopoverContent>
    </Popover>
  );
}
