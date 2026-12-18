// src/utils/serviceImages.js

import fallbackServiceImg from "../assets/images/categories/fallback-service.jpg";
import plumbingImg from "../assets/images/categories/plumbing.jpg";
import electricalImg from "../assets/images/categories/electrical.jpg";
import cleaningImg from "../assets/images/categories/cleaning.jpg";
import acRepairImg from "../assets/images/categories/ac-repair.jpg";
import carpentryImg from "../assets/images/categories/carpentry.jpg";
import paintingImg from "../assets/images/categories/painting.jpg";
import cybercafeImg from "../assets/images/categories/cybercafe.jpg";

// Category name -> Photo mapping
export const CATEGORY_IMAGES = {
  "all services": fallbackServiceImg,
  plumbing: plumbingImg,
  electrical: electricalImg,
  "electrical services": electricalImg,
  cleaning: cleaningImg,
  "home cleaning": cleaningImg,
  "ac repair": acRepairImg,
  carpentry: carpentryImg,
  painting: paintingImg,
  cybercafe: cybercafeImg,
};

export function getCategoryImage(categoryName = "") {
  const key = categoryName.trim().toLowerCase();
  return CATEGORY_IMAGES[key] || fallbackServiceImg;
}

export function getServiceImage(service) {
  if (!service) return fallbackServiceImg;

  // 1. Explicit image from MySQL or local data
  if (service.image && typeof service.image === "string") {
    return service.image;
  }
  if (service.image_url && typeof service.image_url === "string") {
    return service.image_url;
  }

  // 2. Match by category
  const categoryKey = (service.category || "").trim().toLowerCase();
  if (CATEGORY_IMAGES[categoryKey]) {
    return CATEGORY_IMAGES[categoryKey];
  }

  // 3. Keyword match on service name
  const name = (service.name || "").toLowerCase();
  if (name.includes("plumb") || name.includes("pipe") || name.includes("tap")) {
    return plumbingImg;
  }
  if (name.includes("electr") || name.includes("wiring")) {
    return electricalImg;
  }
  if (name.includes("clean")) {
    return cleaningImg;
  }
  if (name.includes("ac ") || name.includes("air condition")) {
    return acRepairImg;
  }
  if (name.includes("carpent") || name.includes("wood") || name.includes("furniture")) {
    return carpentryImg;
  }
  if (name.includes("paint") || name.includes("wall")) {
    return paintingImg;
  }

  if (name.includes("cyber") || name.includes("cafe")) {
    return cybercafeImg;
  }

  // 4. Safe fallback
  return fallbackServiceImg;
}

export function handleImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = fallbackServiceImg;
}