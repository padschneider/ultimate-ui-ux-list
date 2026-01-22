import { useState, useRef, useEffect } from 'react';
import { Plus, MoreHorizontal, Copy, Trash2, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useDatabase } from '@/store/database-context';
import { cn } from '@/lib/utils';

export function ViewTabs() {
  const { database, activeView, addView, deleteView, renameView, setActiveView, duplicateView } = useDatabase();
  const [editingViewId, setEditingViewId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [viewToDelete, setViewToDelete] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingViewId && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingViewId]);

  const handleStartRename = (viewId: string, currentName: string) => {
    setEditingViewId(viewId);
    setEditingName(currentName);
  };

  const handleFinishRename = () => {
    if (editingViewId && editingName.trim()) {
      renameView(editingViewId, editingName.trim());
    }
    setEditingViewId(null);
    setEditingName('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleFinishRename();
    } else if (e.key === 'Escape') {
      setEditingViewId(null);
      setEditingName('');
    }
  };

  const handleDeleteClick = (viewId: string) => {
    setViewToDelete(viewId);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (viewToDelete) {
      deleteView(viewToDelete);
    }
    setDeleteDialogOpen(false);
    setViewToDelete(null);
  };

  return (
    <div className="flex items-center gap-1 border-b border-border pb-2">
      {database.views.map((view) => (
        <div key={view.id} className="flex items-center">
          {editingViewId === view.id ? (
            <Input
              ref={inputRef}
              value={editingName}
              onChange={(e) => setEditingName(e.target.value)}
              onBlur={handleFinishRename}
              onKeyDown={handleKeyDown}
              className="h-8 w-32 text-sm"
            />
          ) : (
            <Button
              variant={view.id === activeView.id ? 'secondary' : 'ghost'}
              size="sm"
              className={cn(
                'h-8 px-3 gap-1.5',
                view.id === activeView.id && 'font-medium'
              )}
              onClick={() => setActiveView(view.id)}
              onDoubleClick={() => handleStartRename(view.id, view.name)}
            >
              {view.name}
            </Button>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 ml-0.5 opacity-0 group-hover:opacity-100 hover:opacity-100 focus:opacity-100 data-[state=open]:opacity-100"
              >
                <MoreHorizontal className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => handleStartRename(view.id, view.name)}>
                <Pencil className="h-4 w-4 mr-2" />
                Rename
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => duplicateView(view.id)}>
                <Copy className="h-4 w-4 mr-2" />
                Duplicate
              </DropdownMenuItem>
              {database.views.length > 1 && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => handleDeleteClick(view.id)}
                    className="text-destructive focus:text-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ))}

      <Button
        variant="ghost"
        size="sm"
        className="h-8 px-2 text-muted-foreground"
        onClick={() => addView()}
      >
        <Plus className="h-4 w-4" />
      </Button>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete view</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this view? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
