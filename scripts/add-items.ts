import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '../src/data/database.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

// Property IDs from the database
const PLATFORM_ID = '36162a3d-db0a-4753-a6da-d55ea8c4b818';
const WEB_OPTION_ID = '8f5e1ff8-51a1-4512-a921-11873e85536e';
const IOS_OPTION_ID = 'b8e23ad3-63c8-4cf2-843c-552775dd03f1';
const ANDROID_OPTION_ID = 'dfe4ac25-0973-40f8-98f4-ca91cfd36230';

interface NewItem {
  name: string;
  content: string;
  platforms?: string[];
}

const itemsToAdd: NewItem[] = [
  {
    name: "Tabs for Panels",
    content: "Tabbed navigation for inspector panels (Animation IN/OUT/LOOP sections)"
  },
  {
    name: "Layer Thumbnails",
    content: "Compact layer panel with block previews for quick selection and reordering"
  },
  {
    name: "UI for Shape Selection",
    content: "Shape picker aligned with Fill/Color panel logic"
  },
  {
    name: "Color Gradients",
    content: "Gradient presets as library assets"
  },
  {
    name: "Updated Color/Fill Panel",
    content: "Reduced click depth for color and fill editing"
  },
  {
    name: "Text Editing UI Enhancements",
    content: "Task-oriented sheets for Font, Size, Color, and Format to reduce cognitive load"
  },
  {
    name: "Crop UI Enhancements",
    content: "Portrait/landscape toggles, 'Original' ratio locking, focus-retaining resizing"
  },
  {
    name: "Inspector Bar Consolidation",
    content: "Grouping related controls into logical dropdowns (e.g., Appearance)"
  },
  {
    name: "Core UI Components",
    content: "Outline Buttons, icon-focused Hover logic"
  },
  {
    name: "Toggle Switches & Steppers",
    content: "Precision input controls for fine-tuning values (opacity, scale, timing)"
  },
  {
    name: "Slider with Number Input",
    content: "Combined slider and numeric input for continuous value ranges"
  },
  {
    name: "X-Y Axis Controls",
    content: "Intuitive 2D coordinate controls for effect parameters (blur focal points, shadow offsets)"
  },
  {
    name: "Reducing complexity in the video timeline",
    content: "Focus on 'foreground-first' modes that hide advanced features by default while remaining accessible to power users. UI/UX research and prototyping."
  },
  {
    name: "Colorpicker default to CMYK as an option",
    content: ""
  },
  {
    name: "Text Font Picker/Chooser/Text Style switching",
    content: "",
    platforms: [WEB_OPTION_ID, IOS_OPTION_ID, ANDROID_OPTION_ID] // Web and Mobile
  }
];

const now = new Date().toISOString();

for (const item of itemsToAdd) {
  const newItem = {
    id: uuidv4(),
    name: item.name,
    content: item.content ? `<p>${item.content}</p>` : "",
    properties: {} as Record<string, unknown>,
    createdAt: now,
    updatedAt: now
  };

  // Add platform property if specified
  if (item.platforms && item.platforms.length > 0) {
    newItem.properties[PLATFORM_ID] = item.platforms;
  }

  db.items.push(newItem);
}

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

console.log(`Added ${itemsToAdd.length} new items. Total items: ${db.items.length}`);
