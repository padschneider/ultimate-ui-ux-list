import { useState, useRef, useEffect } from 'react';
import { DatabaseProvider, useDatabase } from '@/store/database-context';
import { AuthProvider, useAuth } from '@/store/auth-context';
import { DatabaseTable } from '@/components/database';
import { LoginPage } from '@/components/auth/login-page';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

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
  const { signOut } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <div className="w-full py-8 px-4">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <div className="mb-2">
              <EditableTitle />
            </div>
            <EditableDescription />
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={signOut}
            className="text-muted-foreground"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign out
          </Button>
        </div>

        {/* Database Table */}
        <DatabaseTable />
      </div>
    </div>
  );
}

function AuthenticatedApp() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <DatabaseProvider>
      <AppContent />
    </DatabaseProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <AuthenticatedApp />
    </AuthProvider>
  );
}

export default App;
