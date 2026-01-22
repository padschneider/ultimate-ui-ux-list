import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CSV_FILE = path.join(__dirname, '../content/vibecode projects/Private & Shared/Vibe Code Projects/Untitled 2b66f31fe05580b49b81dd14892c6faa.csv');
const MD_FOLDER = path.join(__dirname, '../content/vibecode projects/General/d3851f9e0a5a416daa036a1aae31e947/Projects/DESIGN/Design Dashboard/Design Tasks');
const DB_FILE = path.join(__dirname, '../src/data/database.json');

// Property IDs from existing database
const PROPERTY_IDS = {
  status: 'c1da8b19-e2ed-4234-ac3f-4dbe40894e1e',
  platform: '36162a3d-db0a-4753-a6da-d55ea8c4b818',
  type: '0e907eab-018f-4e5c-b52a-00ca4b34ce73',
};

// Option IDs
const OPTION_IDS = {
  statusDone: 'ce133d0a-c401-417f-9a9a-8138cfe96dbe',
  platformWeb: '8f5e1ff8-51a1-4512-a921-11873e85536e',
  platformEngine: 'bbcdbb10-0b7e-4015-a6a2-4031a715caf3',
  typeVibe: 'f4085e1f-c991-452b-8a50-a31c7b28a5d9',
};

function generateId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function parseCSV(content: string): Record<string, string>[] {
  const lines = content.split('\n');
  const headers = parseCSVLine(lines[0]);
  const rows: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const values = parseCSVLine(lines[i]);
    const row: Record<string, string> = {};
    headers.forEach((header, idx) => {
      row[header] = values[idx] || '';
    });
    rows.push(row);
  }

  return rows;
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());

  return result;
}

function findMarkdownFile(name: string): string | null {
  if (!fs.existsSync(MD_FOLDER)) return null;

  const files = fs.readdirSync(MD_FOLDER);
  const cleanName = name.replace(/[/:]/g, '').replace(/\s+/g, ' ').trim();

  for (const file of files) {
    if (!file.endsWith('.md')) continue;

    // Extract name from filename (remove hash and extension)
    const fileNameMatch = file.match(/^(.+?)\s+[a-f0-9]{32}\.md$/);
    if (fileNameMatch) {
      const mdName = fileNameMatch[1].replace(/[/:]/g, '').replace(/\s+/g, ' ').trim();
      if (mdName.toLowerCase() === cleanName.toLowerCase()) {
        return path.join(MD_FOLDER, file);
      }
    }

    // Partial matching for long names
    const simpleMatch = file.replace(/\s+[a-f0-9]{32}\.md$/, '').replace(/[/:]/g, '').replace(/\s+/g, ' ').trim();
    if (cleanName.length > 20 && simpleMatch.toLowerCase().startsWith(cleanName.toLowerCase().substring(0, 20))) {
      return path.join(MD_FOLDER, file);
    }
    if (simpleMatch.length > 20 && cleanName.toLowerCase().startsWith(simpleMatch.toLowerCase().substring(0, 20))) {
      return path.join(MD_FOLDER, file);
    }
  }

  return null;
}

function parseMarkdownContent(filePath: string): string {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');

  // Skip the title and property lines at the top
  let startIdx = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (line.startsWith('# ')) {
      startIdx = i + 1;
      continue;
    }

    if (line === '') {
      startIdx = i + 1;
      continue;
    }

    // Skip property lines
    if (line.match(/^[A-Za-z0-9\s.]+:\s*.+$/)) {
      startIdx = i + 1;
      continue;
    }

    break;
  }

  const contentLines = lines.slice(startIdx);
  const markdown = contentLines.join('\n').trim();

  return markdownToHtml(markdown);
}

function markdownToHtml(md: string): string {
  if (!md) return '';

  let html = md
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '<p><em>[Image: $1]</em></p>')
    .replace(/\[([^\]]+\.mp4)\]\([^)]+\)/g, '<p><em>[Video: $1]</em></p>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>');

  const blocks = html.split('\n\n');
  const processedBlocks: string[] = [];

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    if (trimmed.includes('\n- ') || trimmed.startsWith('- ')) {
      const items = trimmed.split('\n').filter(line => line.trim().startsWith('- '));
      const listItems = items.map(item => `<li>${item.replace(/^-\s*/, '').trim()}</li>`).join('');
      processedBlocks.push(`<ul>${listItems}</ul>`);
    } else if (trimmed.startsWith('<')) {
      processedBlocks.push(trimmed);
    } else {
      processedBlocks.push(`<p>${trimmed.replace(/\n/g, '<br>')}</p>`);
    }
  }

  return processedBlocks.join('\n');
}

function main() {
  // Read existing database
  const dbContent = fs.readFileSync(DB_FILE, 'utf-8');
  const database = JSON.parse(dbContent);

  // Get existing item names for duplicate detection
  const existingNames = new Set(database.items.map((item: { name: string }) => item.name.toLowerCase()));

  // Read and parse CSV
  const csvContent = fs.readFileSync(CSV_FILE, 'utf-8');
  const rows = parseCSV(csvContent);

  console.log(`Found ${rows.length} items in CSV`);

  let addedCount = 0;
  let skippedCount = 0;
  let matchedMdCount = 0;

  const newItems: Array<{
    id: string;
    name: string;
    content: string;
    properties: Record<string, unknown>;
    createdAt: string;
    updatedAt: string;
  }> = [];

  for (const row of rows) {
    const name = row['Name'] || 'Untitled';

    // Check for duplicates
    if (existingNames.has(name.toLowerCase())) {
      console.log(`  Skipped (duplicate): ${name}`);
      skippedCount++;
      continue;
    }

    // Find markdown content
    const mdFile = findMarkdownFile(name);
    let content = '';
    if (mdFile) {
      matchedMdCount++;
      try {
        content = parseMarkdownContent(mdFile);
      } catch (e) {
        console.error(`  Error parsing markdown for "${name}":`, e);
      }
    }

    // Build properties
    const itemProperties: Record<string, unknown> = {};

    // Status: Archived → Done
    if (row['Status'] === 'Archived') {
      itemProperties[PROPERTY_IDS.status] = OPTION_IDS.statusDone;
    }

    // Type: if contains "Vibe" → Type: Vibe
    if (row['Type'] && row['Type'].includes('Vibe')) {
      itemProperties[PROPERTY_IDS.type] = [OPTION_IDS.typeVibe];
    }

    // Platform mapping
    if (row['Platform']) {
      const platforms = row['Platform'].split(',').map(p => p.trim());
      const platformIds: string[] = [];

      for (const platform of platforms) {
        if (platform === 'Web') {
          platformIds.push(OPTION_IDS.platformWeb);
        } else if (platform === 'Engine') {
          platformIds.push(OPTION_IDS.platformEngine);
        }
      }

      if (platformIds.length > 0) {
        itemProperties[PROPERTY_IDS.platform] = platformIds;
      }
    }

    const now = new Date().toISOString();
    newItems.push({
      id: generateId(),
      name,
      content,
      properties: itemProperties,
      createdAt: now,
      updatedAt: now,
    });

    addedCount++;
  }

  // Add new items to database
  database.items = [...database.items, ...newItems];

  // Write updated database
  fs.writeFileSync(DB_FILE, JSON.stringify(database, null, 2));

  console.log(`\nSummary:`);
  console.log(`  Added: ${addedCount} items`);
  console.log(`  Skipped (duplicates): ${skippedCount}`);
  console.log(`  Matched markdown files: ${matchedMdCount}`);
  console.log(`\nDatabase updated: ${DB_FILE}`);
}

main();
