# Automatic GitHub Backup

This project supports automatic backups to a private GitHub Gist. Every change to the database is backed up after a short debounce period (3 seconds of inactivity).

## Setup

### 1. Add the database column

Run this SQL in your Supabase SQL Editor:

```sql
ALTER TABLE databases ADD COLUMN backup_gist_id TEXT;
```

### 2. Create a GitHub Personal Access Token

1. Go to https://github.com/settings/tokens/new?scopes=gist
2. Give it a name like "Database Backup"
3. Select the `gist` scope (should be pre-selected from the link)
4. Generate and copy the token

### 3. Add the token to your environment

Add to `.env.local`:

```
VITE_GITHUB_BACKUP_TOKEN=ghp_your_token_here
```

### 4. Restart the dev server

```bash
npm run dev
```

## How it works

- On first database change, a new **private** gist is created
- The gist ID is stored in Supabase (`backup_gist_id` column), so all browsers/devices share the same backup
- Subsequent changes update the same gist
- Backups are debounced: waits 3 seconds after the last change before backing up
- Minimum 5 seconds between backups to avoid rate limiting

## Viewing your backups

Check the browser console for the gist URL, or find it in your GitHub gists: https://gist.github.com

Each backup is a JSON file containing the full database state with a timestamp. GitHub keeps the full revision history, so you can restore from any point in time.

## Restoring from backup

To restore, you would need to:
1. Download the JSON from your gist
2. Parse the `database` object from the backup
3. Use the Supabase dashboard or write a script to restore the data

(Automated restore is not yet implemented)
