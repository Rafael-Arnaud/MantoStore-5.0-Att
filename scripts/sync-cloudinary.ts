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

 const DATA_FILE = path.join(process.cwd(), 'products.json');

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

     const newProducts: any[] = allResources.map(resource => {
       const publicId = resource.public_id;
       const folder = resource.asset_folder || resource.folder || '';
       
       let competition = 'Outras';
       if (folder.toLowerCase().includes('brasileirao')) competition = 'Brasileirão';
       else if (folder.toLowerCase().includes('laliga')) competition = 'LaLiga';
       else if (folder.toLowerCase().includes('copa2026') || folder.toLowerCase().includes('nationalteams')) competition = 'Copa 2026';
       else if (folder.toLowerCase().includes('premier')) competition = 'Premier League';

       // Try to extract year and team name from publicId
       const parts = publicId.split('_');
       let year = '2024/25';
       let teamParts = parts;

       if (parts[0] && (parts[0].length === 4 || parts[0].length === 2) && !isNaN(Number(parts[0]))) {
         year = parts[0].length === 4 ? `${parts[0].slice(0,2)}/${parts[0].slice(2)}` : `20${parts[0]}`;
         teamParts = parts.slice(1);
       }

       const team = teamParts.join(' ').replace(/-/g, ' ');

       return {
         id: resource.asset_id,
         team: team,
         year: year,
         competition: competition,
         image: publicId,
         price: 299.90
       };
     });

     fs.writeFileSync(DATA_FILE, JSON.stringify(newProducts, null, 2));
     console.log(`Successfully updated products.json with ${newProducts.length} items.`);

  } catch (error) {
    console.error('Error during sync:', error);
  }
}

sync();
