import { DatabaseProvider } from '@/store/database-context';
import { DatabaseTable } from '@/components/database';
import { Database } from 'lucide-react';

function App() {
  return (
    <DatabaseProvider>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto py-8 px-4">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <Database className="h-8 w-8 text-primary" />
              <h1 className="text-3xl font-bold">Database View</h1>
            </div>
            <p className="text-muted-foreground">
              A Notion-like database table. Add items, properties, filter, sort, and group your data.
            </p>
          </div>

          {/* Database Table */}
          <DatabaseTable />
        </div>
      </div>
    </DatabaseProvider>
  );
}

export default App;
