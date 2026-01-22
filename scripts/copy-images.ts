import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATABASE_FILE = path.join(__dirname, '../src/data/database.json');
const CONTENT_PATH = path.join(__dirname, '../content/ultimate list/The ultimate UI UX Issue List');
const PUBLIC_IMAGES = path.join(__dirname, '../public/images');

function main() {
  const db = JSON.parse(fs.readFileSync(DATABASE_FILE, 'utf-8'));

  // Extract all unique image paths from content
  const imgRegex = /src="\/images\/([^"]+)"/g;
  const imagePaths = new Set<string>();

  for (const item of db.items) {
    if (!item.content) continue;
    let match;
    while ((match = imgRegex.exec(item.content)) !== null) {
      imagePaths.add(match[1]);
    }
  }

  console.log('Found', imagePaths.size, 'unique image paths');

  // Get all content folders
  const contentFolders = fs.readdirSync(CONTENT_PATH, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  let copied = 0;

  // Create directories and copy files
  for (const imgPath of imagePaths) {
    const parts = imgPath.split('/');
    const folder = parts[0];
    const file = parts[1];

    if (folder === 'shared') continue; // Already handled

    const destFolder = path.join(PUBLIC_IMAGES, folder);
    if (!fs.existsSync(destFolder)) {
      fs.mkdirSync(destFolder, { recursive: true });
    }

    // Find source folder in content
    for (const srcFolder of contentFolders) {
      const cleanSrc = srcFolder.replace(/[^a-zA-Z0-9\s-]/g, '').replace(/\s+/g, '-').toLowerCase().substring(0, 50);

      if (cleanSrc === folder || cleanSrc.startsWith(folder)) {
        // Try different filename variations
        const variations = [
          file,
          file.replace(/-/g, ' '),
          file.replace(/-(\d)/g, ' $1'),
        ];

        for (const variation of variations) {
          const srcPath = path.join(CONTENT_PATH, srcFolder, variation);
          const destPath = path.join(destFolder, file);

          if (fs.existsSync(srcPath)) {
            try {
              fs.copyFileSync(srcPath, destPath);
              console.log('Copied:', srcPath, '->', destPath);
              copied++;
            } catch (e) {
              console.error('Error copying:', srcPath, e);
            }
            break;
          }
        }
        break;
      }
    }
  }

  console.log('\nCopied', copied, 'images');
}

main();
