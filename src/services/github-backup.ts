import type { Database } from '@/types/database';
import { databaseService } from './database-service';

const BACKUP_FILENAME = 'database-backup.json';

interface GistFile {
  content: string;
}

interface GistResponse {
  id: string;
  html_url: string;
  files: Record<string, GistFile>;
}

function getToken(): string | null {
  return import.meta.env.VITE_GITHUB_BACKUP_TOKEN || null;
}

export function isBackupConfigured(): boolean {
  return !!getToken();
}

export function getGistUrl(gistId: string | null): string | null {
  return gistId ? `https://gist.github.com/${gistId}` : null;
}

async function createGist(database: Database): Promise<string | null> {
  const token = getToken();
  if (!token) {
    console.warn('GitHub backup: No token configured');
    return null;
  }

  const backupData = {
    exportedAt: new Date().toISOString(),
    database,
  };

  try {
    const response = await fetch('https://api.github.com/gists', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        Accept: 'application/vnd.github+json',
      },
      body: JSON.stringify({
        description: `Database backup - ${database.name}`,
        public: false,
        files: {
          [BACKUP_FILENAME]: {
            content: JSON.stringify(backupData, null, 2),
          },
        },
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('GitHub backup: Failed to create gist', error);
      return null;
    }

    const gist = (await response.json()) as GistResponse;
    console.log('GitHub backup: Created new gist', gist.html_url);

    // Store the gist ID in the database
    await databaseService.updateDatabaseMeta(database.id, { backupGistId: gist.id });

    return gist.id;
  } catch (error) {
    console.error('GitHub backup: Error creating gist', error);
    return null;
  }
}

async function updateGist(database: Database): Promise<string | null> {
  const token = getToken();
  const gistId = database.backupGistId;

  if (!token) {
    console.warn('GitHub backup: No token configured');
    return null;
  }

  if (!gistId) {
    // No existing gist, create one
    return createGist(database);
  }

  const backupData = {
    exportedAt: new Date().toISOString(),
    database,
  };

  try {
    const response = await fetch(`https://api.github.com/gists/${gistId}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        Accept: 'application/vnd.github+json',
      },
      body: JSON.stringify({
        description: `Database backup - ${database.name} - Updated ${new Date().toISOString()}`,
        files: {
          [BACKUP_FILENAME]: {
            content: JSON.stringify(backupData, null, 2),
          },
        },
      }),
    });

    if (response.status === 404) {
      // Gist was deleted, create a new one
      console.log('GitHub backup: Gist not found, creating new one');
      return createGist(database);
    }

    if (!response.ok) {
      const error = await response.text();
      console.error('GitHub backup: Failed to update gist', error);
      return null;
    }

    console.log('GitHub backup: Updated gist', getGistUrl(gistId));
    return gistId;
  } catch (error) {
    console.error('GitHub backup: Error updating gist', error);
    return null;
  }
}

// Debounced backup function
let backupTimeout: ReturnType<typeof setTimeout> | null = null;
let lastBackupTime = 0;
const MIN_BACKUP_INTERVAL = 5000; // Minimum 5 seconds between backups
const DEBOUNCE_DELAY = 3000; // Wait 3 seconds after last change

export function scheduleBackup(database: Database): void {
  if (!isBackupConfigured()) {
    return;
  }

  // Clear any pending backup
  if (backupTimeout) {
    clearTimeout(backupTimeout);
  }

  // Schedule a new backup after debounce delay
  backupTimeout = setTimeout(async () => {
    const now = Date.now();
    if (now - lastBackupTime < MIN_BACKUP_INTERVAL) {
      // Too soon, reschedule
      scheduleBackup(database);
      return;
    }

    lastBackupTime = now;
    await updateGist(database);
  }, DEBOUNCE_DELAY);
}
