import { useState } from 'react';
import { Type } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

interface NameHeaderProps {
  name: string;
  onNameChange: (name: string) => void;
}

export function NameHeader({ name, onNameChange }: NameHeaderProps) {
  const [open, setOpen] = useState(false);
  const [editName, setEditName] = useState(name);

  const handleNameChange = () => {
    if (editName && editName !== name) {
      onNameChange(editName);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className="h-8 px-2 font-normal justify-start gap-2 w-full"
        >
          <Type className="h-4 w-4" />
          <span className="truncate">{name}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-3" align="start">
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Column name</label>
            <Input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onBlur={handleNameChange}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleNameChange();
                  setOpen(false);
                }
              }}
              className="h-8"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            This is the primary name column and cannot be deleted.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  );
}
