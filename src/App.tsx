import { useState, useRef, useEffect } from 'react';
import { DatabaseProvider, useDatabase } from '@/store/database-context';
import { DatabaseTable } from '@/components/database';

function EditableTitle() {
  const { database, setDatabaseName } = useDatabase();
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(database.name);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(database.name);
  }, [database.name]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (value.trim()) {
      setDatabaseName(value.trim());
    } else {
      setValue(database.name);
    }
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleSave();
          if (e.key === 'Escape') {
            setValue(database.name);
            setIsEditing(false);
          }
        }}
        className="text-3xl font-bold bg-transparent border-none outline-none focus:ring-0 w-full"
      />
    );
  }

  return (
    <h1
      className="text-3xl font-bold cursor-pointer hover:bg-muted/50 rounded px-1 -mx-1"
      onClick={() => setIsEditing(true)}
    >
      {database.name}
    </h1>
  );
}

function EditableDescription() {
  const { database, setDatabaseDescription } = useDatabase();
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(database.description);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(database.description);
  }, [database.description]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    setDatabaseDescription(value.trim());
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleSave();
          if (e.key === 'Escape') {
            setValue(database.description);
            setIsEditing(false);
          }
        }}
        className="text-muted-foreground bg-transparent border-none outline-none focus:ring-0 w-full"
      />
    );
  }

  return (
    <p
      className="text-muted-foreground cursor-pointer hover:bg-muted/50 rounded px-1 -mx-1"
      onClick={() => setIsEditing(true)}
    >
      {database.description || 'Add a description...'}
    </p>
  );
}

function AppContent() {
  return (
    <div className="min-h-screen bg-background">
      <div className="w-full py-8 px-4">
        {/* Header */}
        <div className="mb-6">
          <div className="mb-2">
            <EditableTitle />
          </div>
          <EditableDescription />
        </div>

        {/* Database Table */}
        <DatabaseTable />
      </div>
    </div>
  );
}

function App() {
  return (
    <DatabaseProvider>
      <AppContent />
    </DatabaseProvider>
  );
}

export default App;
