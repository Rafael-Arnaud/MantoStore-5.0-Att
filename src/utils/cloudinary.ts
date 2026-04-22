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
  
   // Cloudinary URLs shouldn't have the publicId encoded if it contains slashes or other path-like structures
   // but since we are prepend-ing the base, let's keep it simple unless there are special characters.
   // If the user has subfolders in publicId, encodeURIComponent would break the slashes.
   return `${CLOUDINARY_BASE_URL}q_auto,f_auto/${cleanId}`;
}
