import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
const envPath = path.join(__dirname, '../.env.local');
const envContent = fs.readFileSync(envPath, 'utf-8');
const env: Record<string, string> = {};
for (const line of envContent.split('\n')) {
  const [key, ...valueParts] = line.split('=');
  if (key && valueParts.length > 0) {
    env[key.trim()] = valueParts.join('=').trim();
  }
}

const supabaseUrl = env.VITE_SUPABASE_URL;
// Use service role key for migration (bypasses RLS)
// Falls back to anon key if service role not available
const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY || env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing VITE_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY/VITE_SUPABASE_ANON_KEY in .env.local');
  process.exit(1);
}

if (!env.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('Warning: SUPABASE_SERVICE_ROLE_KEY not found, using anon key.');
  console.warn('If uploads fail due to RLS, add the service role key to .env.local\n');
}

const supabase = createClient(supabaseUrl, supabaseKey);

const PUBLIC_IMAGES_PATH = path.join(__dirname, '../public/images');
const BUCKET_NAME = 'images';

async function uploadFile(localPath: string, storagePath: string): Promise<string | null> {
  const fileBuffer = fs.readFileSync(localPath);
  const contentType = localPath.endsWith('.png') ? 'image/png'
    : localPath.endsWith('.jpg') || localPath.endsWith('.jpeg') ? 'image/jpeg'
    : localPath.endsWith('.gif') ? 'image/gif'
    : localPath.endsWith('.webp') ? 'image/webp'
    : 'application/octet-stream';

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(storagePath, fileBuffer, {
      contentType,
      upsert: true,
    });

  if (error) {
    console.error(`Failed to upload ${storagePath}:`, error.message);
    return null;
  }

  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(storagePath);
  return data.publicUrl;
}

async function main() {
  console.log('Starting migration of images to Supabase Storage...\n');

  // Check if bucket exists by trying to list files
  const { error: bucketError } = await supabase.storage.from(BUCKET_NAME).list('', { limit: 1 });
  if (bucketError) {
    console.error(`Bucket "${BUCKET_NAME}" not found or not accessible.`);
    console.error('Please create a public bucket named "images" in your Supabase dashboard:');
    console.error('1. Go to Storage in your Supabase project');
    console.error('2. Click "New bucket"');
    console.error('3. Name it "images"');
    console.error('4. Enable "Public bucket"');
    console.error('5. Create the bucket and run this script again\n');
    process.exit(1);
  }

  // Build a map of old paths to new URLs
  const urlMap: Record<string, string> = {};
  let uploadedCount = 0;
  let skippedCount = 0;

  // Get all image folders
  const folders = fs.readdirSync(PUBLIC_IMAGES_PATH, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  console.log(`Found ${folders.length} image folders\n`);

  for (const folder of folders) {
    const folderPath = path.join(PUBLIC_IMAGES_PATH, folder);
    const files = fs.readdirSync(folderPath)
      .filter(f => /\.(png|jpg|jpeg|gif|webp)$/i.test(f));

    for (const file of files) {
      const localPath = path.join(folderPath, file);
      const storagePath = `static/${folder}/${file}`;
      const oldUrl = `/images/${folder}/${file}`;

      // Check if already uploaded
      const { data: existing } = await supabase.storage
        .from(BUCKET_NAME)
        .list(`static/${folder}`, { search: file });

      if (existing && existing.length > 0) {
        const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(storagePath);
        urlMap[oldUrl] = data.publicUrl;
        skippedCount++;
        console.log(`  Skipped (exists): ${storagePath}`);
        continue;
      }

      const newUrl = await uploadFile(localPath, storagePath);
      if (newUrl) {
        urlMap[oldUrl] = newUrl;
        uploadedCount++;
        console.log(`  Uploaded: ${storagePath}`);
      }
    }
  }

  console.log(`\nUploaded ${uploadedCount} images, skipped ${skippedCount} existing`);

  // Now update all items in the database
  console.log('\nUpdating database references...');

  const { data: items, error: fetchError } = await supabase
    .from('items')
    .select('id, content')
    .not('content', 'is', null);

  if (fetchError) {
    console.error('Failed to fetch items:', fetchError.message);
    process.exit(1);
  }

  let updatedCount = 0;
  for (const item of items || []) {
    if (!item.content) continue;

    let newContent = item.content;
    let changed = false;

    for (const [oldUrl, newUrl] of Object.entries(urlMap)) {
      if (newContent.includes(oldUrl)) {
        newContent = newContent.split(oldUrl).join(newUrl);
        changed = true;
      }
    }

    if (changed) {
      const { error: updateError } = await supabase
        .from('items')
        .update({ content: newContent })
        .eq('id', item.id);

      if (updateError) {
        console.error(`Failed to update item ${item.id}:`, updateError.message);
      } else {
        updatedCount++;
      }
    }
  }

  console.log(`Updated ${updatedCount} items with new image URLs`);
  console.log('\nMigration complete!');
  console.log('\nYou can now safely delete public/images/ folder if desired.');
}

main().catch(console.error);
