import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';

const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;
const cloudName = 'drvnhj6p2';

if (!apiKey || !apiSecret) {
  console.error('Missing CLOUDINARY_API_KEY or CLOUDINARY_API_SECRET');
  process.exit(1);
}

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
});

const DATA_FILE = path.join(process.cwd(), 'src/data/shirtsData.json');

async function sync() {
  try {
    console.log('Fetching all resources from Cloudinary...');
    let allResources: any[] = [];
    let nextCursor: string | undefined = undefined;

    do {
      const result = await cloudinary.api.resources({
        type: 'upload',
        prefix: '',
        max_results: 500,
        next_cursor: nextCursor,
      });
      allResources = [...allResources, ...result.resources];
      nextCursor = result.next_cursor;
    } while (nextCursor);

    console.log(`Found ${allResources.length} resources.`);

    // Read existing data
    let existingData: Record<string, any[]> = {};
    if (fs.existsSync(DATA_FILE)) {
      existingData = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    }

    // Flatten existing data to check for duplicates by public_id
    const existingPublicIds = new Map();
    Object.entries(existingData).forEach(([cat, items]) => {
      items.forEach(item => {
        existingPublicIds.set(item.publicId, { ...item, category: cat });
      });
    });

    const newData: Record<string, any[]> = {
      brasileirao: [],
      laliga: [],
      copa2026: [],
      outras: []
    };

    allResources.forEach(resource => {
      const publicId = resource.public_id;
      const folder = resource.asset_folder || resource.folder || '';
      
      let category = 'outras';
      if (folder.includes('Brasileirao')) category = 'brasileirao';
      else if (folder.includes('LaLiga')) category = 'laliga';
      else if (folder.includes('Copa2026') || folder.includes('NationalTeams')) category = 'copa2026';

      // Use existing item if found, otherwise create new
      const existingItem = existingPublicIds.get(publicId);
      
      if (existingItem) {
        // Keep existing category if it matches one of our targets
        const finalCategory = newData[existingItem.category] ? existingItem.category : category;
        if (!newData[finalCategory]) newData[finalCategory] = [];
        newData[finalCategory].push({
          ...existingItem,
          url: `https://res.cloudinary.com/${cloudName}/image/upload/q_auto,f_auto,c_fill,g_center,h_600,w_450/${publicId}`
        });
      } else {
        // Extract name and year from publicId as best as possible
        // Example: 2526_Flamengo_Home_All_Sponsors_S-4XL
        const parts = publicId.split('_');
        let year = '2025/26';
        if (parts[0] && parts[0].length === 4 && !isNaN(Number(parts[0]))) {
           year = parts[0].startsWith('2') ? parts[0].slice(0,2) + '/' + parts[0].slice(2) : parts[0];
        }
        
        const name = publicId.replace(/_/g, ' ').replace(/-/g, ' ');
        
        newData[category].push({
          id: resource.asset_id,
          publicId: publicId,
          name: name,
          type: "Camisa",
          year: year,
          url: `https://res.cloudinary.com/${cloudName}/image/upload/q_auto,f_auto,c_fill,g_center,h_600,w_450/${publicId}`
        });
      }
    });

    // Remove empty categories
    Object.keys(newData).forEach(key => {
      if (newData[key].length === 0 && !['brasileirao', 'laliga', 'copa2026'].includes(key)) {
        delete newData[key];
      }
    });

    fs.writeFileSync(DATA_FILE, JSON.stringify(newData, null, 2));
    console.log('Successfully updated src/data/shirtsData.json');

  } catch (error) {
    console.error('Error during sync:', error);
  }
}

sync();
