export const CLOUDINARY_BASE_URL = "https://res.cloudinary.com/drvnhj6p2/image/upload/";

/**
 * Builds a reliable Cloudinary URL from an image ID or a full URL.
 * Also handles removing extensions and adding default optimizations.
 */
export function buildCloudinaryUrl(image: string | undefined): string {
  if (!image) return "";
  
  // If it's already a full URL, return it as is
  if (image.startsWith('http')) return image;
  
  // Remove file extension if present (e.g., .jpg, .png) as Cloudinary only needs the publicId
  const cleanId = image.replace(/\.[^/.]+$/, "");
  
  // Encode URI component to handle special characters safely
  const encodedId = encodeURIComponent(cleanId);
  
  return `${CLOUDINARY_BASE_URL}q_auto,f_auto/${encodedId}`;
}
