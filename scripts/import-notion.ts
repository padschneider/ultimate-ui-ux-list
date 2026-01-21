import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CONTENT_PATH = path.join(__dirname, '../content/ultimate list');
const CSV_FILE = path.join(CONTENT_PATH, 'The ultimate UI UX Issue List 2ee6f31fe05580619725d99cd70098b8.csv');
const MD_FOLDER = path.join(CONTENT_PATH, 'The ultimate UI UX Issue List');
const OUTPUT_FILE = path.join(__dirname, '../src/data/imported-database.ts');

// Color assignments for property options
const PROPERTY_COLORS = [
  'bg-gray-100 text-gray-800',
  'bg-red-100 text-red-800',
  'bg-orange-100 text-orange-800',
  'bg-yellow-100 text-yellow-800',
  'bg-green-100 text-green-800',
  'bg-blue-100 text-blue-800',
  'bg-purple-100 text-purple-800',
  'bg-pink-100 text-pink-800',
];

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
  const files = fs.readdirSync(MD_FOLDER);

  // Clean the name for matching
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

    // Also try partial matching for long names
    const simpleMatch = file.replace(/\s+[a-f0-9]{32}\.md$/, '').replace(/[/:]/g, '').replace(/\s+/g, ' ').trim();
    if (cleanName.length > 30 && simpleMatch.toLowerCase().startsWith(cleanName.toLowerCase().substring(0, 30))) {
      return path.join(MD_FOLDER, file);
    }
    if (cleanName.toLowerCase().startsWith(simpleMatch.toLowerCase().substring(0, 30))) {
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
  let inProperties = true;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Skip title line
    if (line.startsWith('# ')) {
      startIdx = i + 1;
      continue;
    }

    // Skip property lines (contain colon, like "Priority: High")
    if (inProperties && line.match(/^[A-Za-z\s.]+:\s*.+$/)) {
      startIdx = i + 1;
      continue;
    }

    // Empty line marks end of properties section
    if (inProperties && line === '') {
      inProperties = false;
      startIdx = i + 1;
      continue;
    }

    // Non-empty line after properties - this is the content
    if (!inProperties && line !== '') {
      break;
    }
  }

  const contentLines = lines.slice(startIdx);
  const markdown = contentLines.join('\n').trim();

  // Convert markdown to simple HTML
  return markdownToHtml(markdown);
}

function markdownToHtml(md: string): string {
  if (!md) return '';

  let html = md
    // Convert images to placeholder text (images won't load from local paths)
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '<p><em>[Image: $1]</em></p>')
    // Convert videos to placeholder
    .replace(/\[([^\]]+\.mp4)\]\([^)]+\)/g, '<p><em>[Video: $1]</em></p>')
    // Convert links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    // Convert bold
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    // Convert italic
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    // Convert inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // Convert headers
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>');

  // Process blocks
  const blocks = html.split('\n\n');
  const processedBlocks: string[] = [];

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    // Check if it's a list
    if (trimmed.includes('\n- ') || trimmed.startsWith('- ')) {
      const items = trimmed.split('\n').filter(line => line.trim().startsWith('- '));
      const listItems = items.map(item => `<li>${item.replace(/^-\s*/, '').trim()}</li>`).join('');
      processedBlocks.push(`<ul>${listItems}</ul>`);
    } else if (trimmed.startsWith('<')) {
      // Already HTML
      processedBlocks.push(trimmed);
    } else {
      // Paragraph
      processedBlocks.push(`<p>${trimmed.replace(/\n/g, '<br>')}</p>`);
    }
  }

  return processedBlocks.join('\n');
}

function main() {
  // Read and parse CSV
  const csvContent = fs.readFileSync(CSV_FILE, 'utf-8');
  const rows = parseCSV(csvContent);

  // Collect unique values for select options
  const statusValues = new Set<string>();
  const categoryValues = new Set<string>();
  const priorityValues = new Set<string>();
  const targetGroupValues = new Set<string>();
  const platformValues = new Set<string>();

  rows.forEach(row => {
    if (row['Status']) statusValues.add(row['Status']);
    if (row['Select']) categoryValues.add(row['Select']);
    if (row['Priority']) priorityValues.add(row['Priority']);
    if (row['Target group']) {
      row['Target group'].split(',').forEach(v => {
        if (v.trim()) targetGroupValues.add(v.trim());
      });
    }
    if (row['Platform']) {
      row['Platform'].split(',').forEach(v => {
        if (v.trim()) platformValues.add(v.trim());
      });
    }
  });

  // Create property definitions with IDs
  const statusOptions = Array.from(statusValues).map((label) => ({
    id: generateId(),
    label,
    color: label === 'Done' ? PROPERTY_COLORS[4] : label === 'Next' ? PROPERTY_COLORS[5] : PROPERTY_COLORS[0],
  }));

  const categoryOptions = Array.from(categoryValues).map((label, idx) => ({
    id: generateId(),
    label,
    color: PROPERTY_COLORS[idx % PROPERTY_COLORS.length],
  }));

  const priorityOptions = ['High', 'Medium', 'Low'].filter(p => priorityValues.has(p)).map((label) => ({
    id: generateId(),
    label,
    color: label === 'High' ? PROPERTY_COLORS[1] : label === 'Medium' ? PROPERTY_COLORS[3] : PROPERTY_COLORS[0],
  }));

  const targetGroupOptions = Array.from(targetGroupValues).map((label, idx) => ({
    id: generateId(),
    label,
    color: PROPERTY_COLORS[(idx + 4) % PROPERTY_COLORS.length],
  }));

  const platformOptions = Array.from(platformValues).map((label, idx) => ({
    id: generateId(),
    label,
    color: PROPERTY_COLORS[(idx + 2) % PROPERTY_COLORS.length],
  }));

  // Create properties
  const statusProperty = { id: generateId(), name: 'Status', type: 'select' as const, options: statusOptions };
  const categoryProperty = { id: generateId(), name: 'Category', type: 'select' as const, options: categoryOptions };
  const priorityProperty = { id: generateId(), name: 'Priority', type: 'select' as const, options: priorityOptions };
  const targetGroupProperty = { id: generateId(), name: 'Target Group', type: 'multi-select' as const, options: targetGroupOptions };
  const platformProperty = { id: generateId(), name: 'Platform', type: 'multi-select' as const, options: platformOptions };
  const phase1Property = { id: generateId(), name: 'Phase 1 Fix', type: 'checkbox' as const };

  const properties = [statusProperty, categoryProperty, priorityProperty, targetGroupProperty, platformProperty, phase1Property];

  // Create lookup maps for option IDs
  const statusMap = new Map(statusOptions.map(o => [o.label, o.id]));
  const categoryMap = new Map(categoryOptions.map(o => [o.label, o.id]));
  const priorityMap = new Map(priorityOptions.map(o => [o.label, o.id]));
  const targetGroupMap = new Map(targetGroupOptions.map(o => [o.label, o.id]));
  const platformMap = new Map(platformOptions.map(o => [o.label, o.id]));

  // Create items
  let matchedCount = 0;
  const items = rows.map(row => {
    const name = row['Name'] || 'Untitled';

    // Try to find and parse markdown content
    const mdFile = findMarkdownFile(name);
    let content = '';
    if (mdFile) {
      matchedCount++;
      try {
        content = parseMarkdownContent(mdFile);
      } catch (e) {
        console.error(`Error parsing markdown for "${name}":`, e);
      }
    }

    // Build properties
    const itemProperties: Record<string, unknown> = {};

    if (row['Status'] && statusMap.has(row['Status'])) {
      itemProperties[statusProperty.id] = statusMap.get(row['Status']);
    }

    if (row['Select'] && categoryMap.has(row['Select'])) {
      itemProperties[categoryProperty.id] = categoryMap.get(row['Select']);
    }

    if (row['Priority'] && priorityMap.has(row['Priority'])) {
      itemProperties[priorityProperty.id] = priorityMap.get(row['Priority']);
    }

    if (row['Target group']) {
      const ids = row['Target group'].split(',')
        .map(v => v.trim())
        .filter(v => targetGroupMap.has(v))
        .map(v => targetGroupMap.get(v));
      if (ids.length > 0) {
        itemProperties[targetGroupProperty.id] = ids;
      }
    }

    if (row['Platform']) {
      const ids = row['Platform'].split(',')
        .map(v => v.trim())
        .filter(v => platformMap.has(v))
        .map(v => platformMap.get(v));
      if (ids.length > 0) {
        itemProperties[platformProperty.id] = ids;
      }
    }

    itemProperties[phase1Property.id] = row['IMG.LY SDK Phase 1 Fixes'] === 'Yes';

    return {
      id: generateId(),
      name,
      content,
      properties: itemProperties,
    };
  });

  console.log(`Matched ${matchedCount}/${rows.length} items to markdown files`);

  // Generate TypeScript file
  const output = `// Auto-generated from Notion export - DO NOT EDIT
import type { Database, Property, DatabaseItem } from '@/types/database';

const statusProperty: Property = ${JSON.stringify(statusProperty, null, 2)};

const categoryProperty: Property = ${JSON.stringify(categoryProperty, null, 2)};

const priorityProperty: Property = ${JSON.stringify(priorityProperty, null, 2)};

const targetGroupProperty: Property = ${JSON.stringify(targetGroupProperty, null, 2)};

const platformProperty: Property = ${JSON.stringify(platformProperty, null, 2)};

const phase1Property: Property = ${JSON.stringify(phase1Property, null, 2)};

const items: Omit<DatabaseItem, 'createdAt' | 'updatedAt'>[] = ${JSON.stringify(items, null, 2)};

export function createImportedDatabase(): Database {
  return {
    id: '${generateId()}',
    name: 'The Ultimate UI/UX Issue List',
    properties: [statusProperty, categoryProperty, priorityProperty, targetGroupProperty, platformProperty, phase1Property],
    items: items.map(item => ({
      ...item,
      createdAt: new Date(),
      updatedAt: new Date(),
    })),
    filters: [],
    sorts: [],
    groupBy: null,
  };
}
`;

  // Ensure directory exists
  const outputDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_FILE, output);
  console.log(`Wrote database to ${OUTPUT_FILE}`);
}

main();
