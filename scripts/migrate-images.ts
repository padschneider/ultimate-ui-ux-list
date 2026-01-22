import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CONTENT_PATH = path.join(__dirname, '../content/ultimate list/The ultimate UI UX Issue List');
const DATABASE_FILE = path.join(__dirname, '../src/data/database.json');
const PUBLIC_IMAGES_PATH = path.join(__dirname, '../public/images');

function sanitizeFolderName(name: string): string {
  return name
    .replace(/[^a-zA-Z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .toLowerCase()
    .substring(0, 50);
}

function findImageFolder(itemName: string): string | null {
  const folders = fs.readdirSync(CONTENT_PATH, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  // Clean item name for matching
  const cleanName = itemName.replace(/[/:'"]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

  for (const folder of folders) {
    const cleanFolder = folder.replace(/[/:'"]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

    // Exact match
    if (cleanFolder === cleanName) {
      return path.join(CONTENT_PATH, folder);
    }

    // Partial match for truncated folder names
    if (cleanName.length > 30 && cleanFolder.startsWith(cleanName.substring(0, 40))) {
      return path.join(CONTENT_PATH, folder);
    }
    if (cleanFolder.length > 30 && cleanName.startsWith(cleanFolder.substring(0, 40))) {
      return path.join(CONTENT_PATH, folder);
    }
  }

  return null;
}

function getImagesFromFolder(folderPath: string): string[] {
  try {
    const files = fs.readdirSync(folderPath);
    return files.filter(f => /\.(png|jpg|jpeg|gif|webp)$/i.test(f));
  } catch {
    return [];
  }
}

function main() {
  // Read database
  const dbContent = fs.readFileSync(DATABASE_FILE, 'utf-8');
  const db = JSON.parse(dbContent);

  // Create public/images if it doesn't exist
  if (!fs.existsSync(PUBLIC_IMAGES_PATH)) {
    fs.mkdirSync(PUBLIC_IMAGES_PATH, { recursive: true });
  }

  let updatedCount = 0;
  let copiedImages = 0;

  // Process each item
  for (const item of db.items) {
    if (!item.content || !item.content.includes('[Image:')) {
      continue;
    }

    const imageFolder = findImageFolder(item.name);
    if (!imageFolder) {
      console.log(`Could not find folder for: ${item.name}`);
      continue;
    }

    const images = getImagesFromFolder(imageFolder);
    if (images.length === 0) {
      console.log(`No images in folder for: ${item.name}`);
      continue;
    }

    // Create destination folder
    const destFolderName = sanitizeFolderName(item.name);
    const destFolder = path.join(PUBLIC_IMAGES_PATH, destFolderName);
    if (!fs.existsSync(destFolder)) {
      fs.mkdirSync(destFolder, { recursive: true });
    }

    // Copy images and build a map
    const imageMap: Record<string, string> = {};
    for (const img of images) {
      const srcPath = path.join(imageFolder, img);
      const destPath = path.join(destFolder, img.toLowerCase().replace(/\s+/g, '-'));

      try {
        fs.copyFileSync(srcPath, destPath);
        // Map original filename to new path
        imageMap[img.toLowerCase()] = `/images/${destFolderName}/${img.toLowerCase().replace(/\s+/g, '-')}`;
        copiedImages++;
      } catch (e) {
        console.error(`Failed to copy ${img}: ${e}`);
      }
    }

    // Replace placeholders in content
    // First, collect all matches
    const imageRegex = /<em>\[Image:\s*([^\]]+)\]<\/em>/g;
    const matches: { fullMatch: string; filename: string }[] = [];
    let match;

    while ((match = imageRegex.exec(item.content)) !== null) {
      matches.push({ fullMatch: match[0], filename: match[1].trim() });
    }

    // Sort images array to ensure consistent order: image.png, image 1.png, image 2.png, etc.
    const sortedImages = [...images].sort((a, b) => {
      const aNum = a.match(/(\d+)/)?.[1];
      const bNum = b.match(/(\d+)/)?.[1];
      if (!aNum && !bNum) return a.localeCompare(b);
      if (!aNum) return -1;
      if (!bNum) return 1;
      return parseInt(aNum) - parseInt(bNum);
    });

    // Replace each placeholder with the corresponding image in order
    let newContent = item.content;
    for (let i = 0; i < matches.length; i++) {
      const { fullMatch, filename } = matches[i];

      // Use the image at the corresponding index
      const img = sortedImages[i];
      if (img) {
        const imagePath = imageMap[img.toLowerCase()];
        if (imagePath) {
          const imgTag = `<img src="${imagePath}" alt="${filename}" style="max-width: 100%; height: auto;" />`;
          // Replace only the first occurrence of this specific match
          newContent = newContent.replace(fullMatch, imgTag);
        }
      }
    }

    if (newContent !== item.content) {
      item.content = newContent;
      updatedCount++;
    }
  }

  // Save updated database
  fs.writeFileSync(DATABASE_FILE, JSON.stringify(db, null, 2));

  console.log(`\nMigration complete:`);
  console.log(`- Updated ${updatedCount} items`);
  console.log(`- Copied ${copiedImages} images`);
}

main();
