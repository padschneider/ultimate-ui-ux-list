import { useState, useRef, useEffect } from 'react';
import { Check, Calendar, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { cn } from '@/lib/utils';
import type { Property, SelectOption } from '@/types/database';

interface CellRendererProps {
  property: Property;
  value: unknown;
  onChange: (value: unknown) => void;
}

export function CellRenderer({ property, value, onChange }: CellRendererProps) {
  switch (property.type) {
    case 'text':
      return <TextCell value={value as string} onChange={onChange} />;
    case 'number':
      return <NumberCell value={value as number} onChange={onChange} />;
    case 'select':
      return (
        <SelectCell
          value={value as string}
          options={property.options || []}
          onChange={onChange}
        />
      );
    case 'multi-select':
      return (
        <MultiSelectCell
          value={(value as string[]) || []}
          options={property.options || []}
          onChange={onChange}
        />
      );
    case 'date':
      return <DateCell value={value as string} onChange={onChange} />;
    case 'checkbox':
      return <CheckboxCell value={value as boolean} onChange={onChange} />;
    case 'url':
      return <UrlCell value={value as string} onChange={onChange} />;
    default:
      return <span className="text-muted-foreground">Unsupported</span>;
  }
}

function TextCell({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [localValue, setLocalValue] = useState(value || '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  useEffect(() => {
    setLocalValue(value || '');
  }, [value]);

  const handleBlur = () => {
    setEditing(false);
    if (localValue !== value) {
      onChange(localValue);
    }
  };

  if (editing) {
    return (
      <Input
        ref={inputRef}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleBlur();
          if (e.key === 'Escape') {
            setLocalValue(value || '');
            setEditing(false);
          }
        }}
        className="h-7 px-2"
      />
    );
  }

  return (
    <div
      className="min-h-[28px] w-full cursor-text px-2 py-1 hover:bg-muted/50 rounded"
      onClick={() => setEditing(true)}
    >
      {value || <span className="text-muted-foreground">Empty</span>}
    </div>
  );
}

function NumberCell({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [editing, setEditing] = useState(false);
  const [localValue, setLocalValue] = useState(value?.toString() || '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  useEffect(() => {
    setLocalValue(value?.toString() || '');
  }, [value]);

  const handleBlur = () => {
    setEditing(false);
    const numValue = localValue ? parseFloat(localValue) : undefined;
    if (numValue !== value) {
      onChange(numValue as number);
    }
  };

  if (editing) {
    return (
      <Input
        ref={inputRef}
        type="number"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleBlur();
          if (e.key === 'Escape') {
            setLocalValue(value?.toString() || '');
            setEditing(false);
          }
        }}
        className="h-7 px-2"
      />
    );
  }

  return (
    <div
      className="min-h-[28px] w-full cursor-text px-2 py-1 hover:bg-muted/50 rounded"
      onClick={() => setEditing(true)}
    >
      {value !== undefined ? value : <span className="text-muted-foreground">Empty</span>}
    </div>
  );
}

function SelectCell({
  value,
  options,
  onChange,
}: {
  value: string;
  options: SelectOption[];
  onChange: (v: string | undefined) => void;
}) {
  const [open, setOpen] = useState(false);
  const selectedOption = options.find((o) => o.id === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="min-h-[28px] w-full cursor-pointer px-1 py-1 hover:bg-muted/50 rounded flex items-center">
          {selectedOption ? (
            <Badge variant="secondary" className={cn('font-normal', selectedOption.color)}>
              {selectedOption.label}
            </Badge>
          ) : (
            <span className="text-muted-foreground px-1">Empty</span>
          )}
        </div>
      </PopoverTrigger>
      <PopoverContent className="p-0 w-[200px]" align="start">
        <Command>
          <CommandInput placeholder="Search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.id}
                  value={option.label}
                  onSelect={() => {
                    onChange(option.id === value ? undefined : option.id);
                    setOpen(false);
                  }}
                >
                  <Badge variant="secondary" className={cn('font-normal', option.color)}>
                    {option.label}
                  </Badge>
                  {option.id === value && <Check className="ml-auto h-4 w-4" />}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function MultiSelectCell({
  value,
  options,
  onChange,
}: {
  value: string[];
  options: SelectOption[];
  onChange: (v: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const selectedOptions = options.filter((o) => value.includes(o.id));

  const toggleOption = (optionId: string) => {
    if (value.includes(optionId)) {
      onChange(value.filter((v) => v !== optionId));
    } else {
      onChange([...value, optionId]);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="min-h-[28px] w-full cursor-pointer px-1 py-1 hover:bg-muted/50 rounded flex items-center flex-wrap gap-1">
          {selectedOptions.length > 0 ? (
            selectedOptions.map((option) => (
              <Badge key={option.id} variant="secondary" className={cn('font-normal', option.color)}>
                {option.label}
              </Badge>
            ))
          ) : (
            <span className="text-muted-foreground px-1">Empty</span>
          )}
        </div>
      </PopoverTrigger>
      <PopoverContent className="p-0 w-[200px]" align="start">
        <Command>
          <CommandInput placeholder="Search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.id}
                  value={option.label}
                  onSelect={() => toggleOption(option.id)}
                >
                  <Badge variant="secondary" className={cn('font-normal', option.color)}>
                    {option.label}
                  </Badge>
                  {value.includes(option.id) && <Check className="ml-auto h-4 w-4" />}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function DateCell({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [editing, setEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  if (editing) {
    return (
      <Input
        ref={inputRef}
        type="date"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setEditing(false)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === 'Escape') setEditing(false);
        }}
        className="h-7 px-2"
      />
    );
  }

  return (
    <div
      className="min-h-[28px] w-full cursor-pointer px-2 py-1 hover:bg-muted/50 rounded flex items-center gap-1"
      onClick={() => setEditing(true)}
    >
      {value ? (
        <>
          <Calendar className="h-3 w-3 text-muted-foreground" />
          {new Date(value).toLocaleDateString()}
        </>
      ) : (
        <span className="text-muted-foreground">Empty</span>
      )}
    </div>
  );
}

function CheckboxCell({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="min-h-[28px] w-full px-2 py-1 flex items-center">
      <Checkbox checked={value || false} onCheckedChange={onChange} />
    </div>
  );
}

function UrlCell({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [localValue, setLocalValue] = useState(value || '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  useEffect(() => {
    setLocalValue(value || '');
  }, [value]);

  const handleBlur = () => {
    setEditing(false);
    if (localValue !== value) {
      onChange(localValue);
    }
  };

  if (editing) {
    return (
      <Input
        ref={inputRef}
        type="url"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleBlur();
          if (e.key === 'Escape') {
            setLocalValue(value || '');
            setEditing(false);
          }
        }}
        className="h-7 px-2"
        placeholder="https://"
      />
    );
  }

  return (
    <div
      className="min-h-[28px] w-full cursor-text px-2 py-1 hover:bg-muted/50 rounded flex items-center gap-1"
      onClick={() => setEditing(true)}
    >
      {value ? (
        <>
          <ExternalLink className="h-3 w-3 text-muted-foreground flex-shrink-0" />
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline truncate"
            onClick={(e) => e.stopPropagation()}
          >
            {value}
          </a>
        </>
      ) : (
        <span className="text-muted-foreground">Empty</span>
      )}
    </div>
  );
}
