import { useState } from 'react';
import { Filter, ArrowUpDown, Layers, Plus, X, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useDatabase } from '@/store/database-context';
import type { FilterCondition, SortCondition } from '@/types/database';

const FILTER_OPERATORS = [
  { value: 'equals', label: 'Equals' },
  { value: 'not_equals', label: 'Does not equal' },
  { value: 'contains', label: 'Contains' },
  { value: 'not_contains', label: 'Does not contain' },
  { value: 'is_empty', label: 'Is empty' },
  { value: 'is_not_empty', label: 'Is not empty' },
  { value: 'greater_than', label: 'Greater than' },
  { value: 'less_than', label: 'Less than' },
];

export function ViewControls() {
  const { database, activeView, searchQuery, setSearchQuery, addFilter, removeFilter, addSort, removeSort, setGroupBy } = useDatabase();
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 flex-wrap">
        {/* Filter */}
        <Popover open={filterOpen} onOpenChange={setFilterOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 gap-1">
              <Filter className="h-3.5 w-3.5" />
              Filter
              {activeView.filters.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5">
                  {activeView.filters.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[400px] p-3" align="start">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium">Filters</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2"
                  onClick={() => {
                    if (database.properties.length > 0) {
                      addFilter({
                        propertyId: database.properties[0].id,
                        operator: 'contains',
                        value: '',
                      });
                    }
                  }}
                >
                  <Plus className="h-3.5 w-3.5 mr-1" />
                  Add filter
                </Button>
              </div>

              {activeView.filters.length === 0 ? (
                <p className="text-sm text-muted-foreground py-2">No filters applied</p>
              ) : (
                <div className="space-y-2">
                  {activeView.filters.map((filter, index) => (
                    <FilterRow
                      key={index}
                      filter={filter}
                      index={index}
                      onRemove={() => removeFilter(index)}
                    />
                  ))}
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>

        {/* Sort */}
        <Popover open={sortOpen} onOpenChange={setSortOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 gap-1">
              <ArrowUpDown className="h-3.5 w-3.5" />
              Sort
              {activeView.sorts.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5">
                  {activeView.sorts.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[320px] p-3" align="start">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium">Sort</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2"
                  onClick={() => {
                    if (database.properties.length > 0) {
                      addSort({
                        propertyId: database.properties[0].id,
                        direction: 'asc',
                      });
                    }
                  }}
                >
                  <Plus className="h-3.5 w-3.5 mr-1" />
                  Add sort
                </Button>
              </div>

              {activeView.sorts.length === 0 ? (
                <p className="text-sm text-muted-foreground py-2">No sorts applied</p>
              ) : (
                <div className="space-y-2">
                  {activeView.sorts.map((sort, index) => (
                    <SortRow
                      key={index}
                      sort={sort}
                      index={index}
                      onRemove={() => removeSort(index)}
                    />
                  ))}
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>

        {/* Group */}
        <Popover open={groupOpen} onOpenChange={setGroupOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 gap-1">
              <Layers className="h-3.5 w-3.5" />
              Group
              {activeView.groupBy && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5">
                  1
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[240px] p-3" align="start">
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Group by</h4>
              <Select
                value={activeView.groupBy?.propertyId || 'none'}
                onValueChange={(value) => {
                  if (value === 'none') {
                    setGroupBy(null);
                  } else {
                    setGroupBy({ propertyId: value });
                  }
                }}
              >
                <SelectTrigger className="h-8">
                  <SelectValue placeholder="Select property" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No grouping</SelectItem>
                  <Separator className="my-1" />
                  {database.properties.map((property) => (
                    <SelectItem key={property.id} value={property.id}>
                      {property.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </PopoverContent>
        </Popover>

        {/* Active filters/sorts display */}
        {(activeView.filters.length > 0 || activeView.sorts.length > 0 || activeView.groupBy) && (
          <div className="flex items-center gap-1 ml-2">
            {activeView.filters.map((filter, index) => {
              const property = database.properties.find((p) => p.id === filter.propertyId);
              const operatorLabel = FILTER_OPERATORS.find((op) => op.value === filter.operator)?.label?.toLowerCase() || filter.operator;
              const needsValue = !['is_empty', 'is_not_empty'].includes(filter.operator);

              // Get display value for select/multi-select properties
              let displayValue = filter.value as string;
              if (needsValue && (property?.type === 'select' || property?.type === 'multi-select')) {
                const option = property.options?.find((o) => o.id === filter.value);
                displayValue = option?.label || (filter.value as string);
              }

              return (
                <Badge key={`filter-${index}`} variant="secondary" className="gap-1 pr-1">
                  {property?.name} {operatorLabel}{needsValue && displayValue ? ` "${displayValue}"` : ''}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-4 w-4 hover:bg-transparent"
                    onClick={() => removeFilter(index)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              );
            })}
            {activeView.sorts.map((sort, index) => {
              const property = database.properties.find((p) => p.id === sort.propertyId);
              return (
                <Badge key={`sort-${index}`} variant="secondary" className="gap-1 pr-1">
                  {property?.name} {sort.direction === 'asc' ? '↑' : '↓'}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-4 w-4 hover:bg-transparent"
                    onClick={() => removeSort(index)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              );
            })}
            {activeView.groupBy && (
              <Badge variant="secondary" className="gap-1 pr-1">
                Grouped by {database.properties.find((p) => p.id === activeView.groupBy?.propertyId)?.name}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 hover:bg-transparent"
                  onClick={() => setGroupBy(null)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )}
          </div>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
        <Input
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-8 w-48 pl-8"
        />
      </div>
    </div>
  );
}

function FilterRow({
  filter,
  index,
  onRemove,
}: {
  filter: FilterCondition;
  index: number;
  onRemove: () => void;
}) {
  const { database, activeView, setFilters } = useDatabase();
  const property = database.properties.find((p) => p.id === filter.propertyId);
  const needsValue = !['is_empty', 'is_not_empty'].includes(filter.operator);

  const updateFilter = (updates: Partial<FilterCondition>) => {
    const newFilters = [...activeView.filters];
    newFilters[index] = { ...filter, ...updates };
    setFilters(newFilters);
  };

  return (
    <div className="flex items-center gap-2">
      <Select
        value={filter.propertyId}
        onValueChange={(value) => updateFilter({ propertyId: value })}
      >
        <SelectTrigger className="h-8 w-[120px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {database.properties.map((prop) => (
            <SelectItem key={prop.id} value={prop.id}>
              {prop.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filter.operator}
        onValueChange={(value) => updateFilter({ operator: value as FilterCondition['operator'] })}
      >
        <SelectTrigger className="h-8 w-[130px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {FILTER_OPERATORS.map((op) => (
            <SelectItem key={op.value} value={op.value}>
              {op.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {needsValue && (
        property?.type === 'select' || property?.type === 'multi-select' ? (
          <Select
            value={filter.value as string || ''}
            onValueChange={(value) => updateFilter({ value })}
          >
            <SelectTrigger className="h-8 flex-1">
              <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent>
              {property.options?.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <Input
            value={(filter.value as string) || ''}
            onChange={(e) => updateFilter({ value: e.target.value })}
            placeholder="Value..."
            className="h-8 flex-1"
          />
        )
      )}

      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onRemove}>
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}

function SortRow({
  sort,
  index,
  onRemove,
}: {
  sort: SortCondition;
  index: number;
  onRemove: () => void;
}) {
  const { database, activeView, setSorts } = useDatabase();

  const updateSort = (updates: Partial<SortCondition>) => {
    const newSorts = [...activeView.sorts];
    newSorts[index] = { ...sort, ...updates };
    setSorts(newSorts);
  };

  return (
    <div className="flex items-center gap-2">
      <Select
        value={sort.propertyId}
        onValueChange={(value) => updateSort({ propertyId: value })}
      >
        <SelectTrigger className="h-8 flex-1">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {database.properties.map((prop) => (
            <SelectItem key={prop.id} value={prop.id}>
              {prop.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={sort.direction}
        onValueChange={(value) => updateSort({ direction: value as 'asc' | 'desc' })}
      >
        <SelectTrigger className="h-8 w-[120px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="asc">Ascending</SelectItem>
          <SelectItem value="desc">Descending</SelectItem>
        </SelectContent>
      </Select>

      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onRemove}>
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}
