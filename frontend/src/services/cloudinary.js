// Centralized Cloudinary media API client with session caching
// Preserves all existing Cloudinary endpoints from Sarju Studio

const CLOUD_NAME = "dmw97yicm";

export const CLOUDINARY_IMAGE_ENDPOINTS = {
  "AI Images": "aiimg.json",
  Branding: "aiimg.json",
  Commercial: "commercialimg.json",
  Events: "eventsimg.json",
  Graphics: "graphicsimg.json",
  "Graphic Design": "graphicsimg.json",
  "Photo Edit": "preweddingimg.json",
  "Product Shoot": "productsimg.json",
  "Website Design": "websiteimg.json",
};

export const CLOUDINARY_VIDEO_ENDPOINTS = {
  Commercial: "commercialvideo.json",
  "Video Editing": "commercialvideo.json",
};

const mediaCache = new Map();
const inflightCache = new Map();

function buildImageUrl(resource, width) {
  const transform = width ? `w_${width},c_limit,q_auto,f_auto` : "q_auto,f_auto";
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transform}/${resource.public_id}.${resource.format}`;
}

function buildVideoUrl(resource) {
  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/q_auto,f_auto/${resource.public_id}.${resource.format}`;
}

function buildVideoPosterUrl(resource) {
  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/so_0,w_720,q_auto,f_jpg/${resource.public_id}.jpg`;
}

/**
 * Fetch and cache images + videos for a given portfolio category.
 * Prevents duplicate network requests across route changes and hover previews.
 */
export async function fetchCategoryMedia(category) {
  if (!category) return { images: [], videos: [], error: null };
  if (mediaCache.has(category)) return mediaCache.get(category);
  if (inflightCache.has(category)) return inflightCache.get(category);

  const imgEndpoint = CLOUDINARY_IMAGE_ENDPOINTS[category];
  const vidEndpoint = CLOUDINARY_VIDEO_ENDPOINTS[category];

  const promise = (async () => {
    let images = [];
    let videos = [];
    let error = null;

    const tasks = [];

    if (imgEndpoint) {
      tasks.push(
        fetch(`https://res.cloudinary.com/${CLOUD_NAME}/image/list/${imgEndpoint}`)
          .then((res) => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.json();
          })
          .then((data) => {
            const resources = Array.isArray(data?.resources) ? data.resources : [];
            images = resources.map((img, idx) => ({
              id: img.asset_id || `${img.public_id}-${idx}`,
              publicId: img.public_id,
              width: img.width || 1200,
              height: img.height || 900,
              format: img.format,
              thumbUrl: buildImageUrl(img, 1000),
              url: buildImageUrl(img),
              createdAt: img.created_at,
            }));
          })
          .catch((err) => {
            console.error(`Error fetching ${category} images:`, err);
            error = err;
          })
      );
    }

    if (vidEndpoint) {
      tasks.push(
        fetch(`https://res.cloudinary.com/${CLOUD_NAME}/video/list/${vidEndpoint}`)
          .then((res) => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.json();
          })
          .then((data) => {
            const resources = Array.isArray(data?.resources) ? data.resources : [];
            videos = resources.map((vid, idx) => ({
              id: vid.asset_id || `${vid.public_id}-${idx}`,
              publicId: vid.public_id,
              width: vid.width || 720,
              height: vid.height || 1280,
              format: vid.format,
              url: buildVideoUrl(vid),
              posterUrl: buildVideoPosterUrl(vid),
              createdAt: vid.created_at,
            }));
          })
          .catch((err) => {
            console.error(`Error fetching ${category} videos:`, err);
            if (!error) error = err;
          })
      );
    }

    await Promise.allSettled(tasks);
    const result = { images, videos, error };
    if (!error || images.length > 0 || videos.length > 0) {
      mediaCache.set(category, result);
    }
    inflightCache.delete(category);
    return result;
  })();

  inflightCache.set(category, promise);
  return promise;
}

export function clearCategoryCache(category) {
  if (category) mediaCache.delete(category);
  else mediaCache.clear();
}

export const SERVICES_GALLERY_ENDPOINT = "ss_services.json";
const SERVICES_GALLERY_CACHE_KEY = "__ss_services__";

/**
 * Fetch the service showcase images from the `ss_services.json` manifest.
 * Used by the Services page gallery.
 */
export async function fetchServicesGallery() {
  if (mediaCache.has(SERVICES_GALLERY_CACHE_KEY)) return mediaCache.get(SERVICES_GALLERY_CACHE_KEY);
  if (inflightCache.has(SERVICES_GALLERY_CACHE_KEY))
    return inflightCache.get(SERVICES_GALLERY_CACHE_KEY);

  const promise = (async () => {
    try {
      const res = await fetch(
        `https://res.cloudinary.com/${CLOUD_NAME}/image/list/${SERVICES_GALLERY_ENDPOINT}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const resources = Array.isArray(data?.resources) ? data.resources : [];
      const images = resources.map((img, idx) => ({
        id: img.asset_id || `${img.public_id}-${idx}`,
        publicId: img.public_id,
        width: img.width || 1200,
        height: img.height || 1500,
        format: img.format,
        thumbUrl: buildImageUrl(img, 1000),
        url: buildImageUrl(img),
        createdAt: img.created_at,
      }));
      mediaCache.set(SERVICES_GALLERY_CACHE_KEY, images);
      return images;
    } catch (err) {
      console.error("[cloudinary] Failed to fetch services gallery:", err);
      return [];
    } finally {
      inflightCache.delete(SERVICES_GALLERY_CACHE_KEY);
    }
  })();

  inflightCache.set(SERVICES_GALLERY_CACHE_KEY, promise);
  return promise;
}

export const MENU_IMAGES_ENDPOINT = "menue_images.json";
const MENU_IMAGES_CACHE_KEY = "__menue_images__";

/**
 * Fetch the menu hover-preview images from the `menue_images.json` manifest.
 * Public ids are keyed by route (INDEX, WORK, SERVICES, ABOUT, CONTACT).
 */
export async function fetchMenuImages() {
  if (mediaCache.has(MENU_IMAGES_CACHE_KEY)) return mediaCache.get(MENU_IMAGES_CACHE_KEY);
  if (inflightCache.has(MENU_IMAGES_CACHE_KEY)) return inflightCache.get(MENU_IMAGES_CACHE_KEY);

  const promise = (async () => {
    try {
      const res = await fetch(
        `https://res.cloudinary.com/${CLOUD_NAME}/image/list/${MENU_IMAGES_ENDPOINT}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const resources = Array.isArray(data?.resources) ? data.resources : [];
      const images = resources.map((img, idx) => ({
        id: img.asset_id || `${img.public_id}-${idx}`,
        publicId: img.public_id,
        width: img.width || 1350,
        height: img.height || 1080,
        format: img.format,
        thumbUrl: buildImageUrl(img, 1200),
        url: buildImageUrl(img),
        createdAt: img.created_at,
      }));
      mediaCache.set(MENU_IMAGES_CACHE_KEY, images);
      return images;
    } catch (err) {
      console.error("[cloudinary] Failed to fetch menu images:", err);
      return [];
    } finally {
      inflightCache.delete(MENU_IMAGES_CACHE_KEY);
    }
  })();

  inflightCache.set(MENU_IMAGES_CACHE_KEY, promise);
  return promise;
}
