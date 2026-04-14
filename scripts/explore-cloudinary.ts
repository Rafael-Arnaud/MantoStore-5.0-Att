
import { v2 as cloudinary } from 'cloudinary';

// Check for environment variables
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;
const cloudName = 'drvnhj6p2'; // Extracted from existing URLs

if (!apiKey || !apiSecret) {
  console.error('Missing CLOUDINARY_API_KEY or CLOUDINARY_API_SECRET');
  process.exit(1);
}

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
});

async function explore() {
  try {
    const result = await cloudinary.api.resources({
      type: 'upload',
      max_results: 10,
    });
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('Error fetching resources:', error);
  }
}

explore();
