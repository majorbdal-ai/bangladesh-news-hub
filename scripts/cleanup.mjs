// Rolling 7-Day News Retention System Cleanup Script
// Runs daily via GitHub Actions, respects Asia/Dhaka timezone

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { DateTime } from "luxon";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const NEWS_PATH = path.join(__dirname, "..", "data", "news.json");
const USED_IMAGES_PATH = path.join(__dirname, "..", "data", "used-images.json");
const LOG_PATH = path.join(__dirname, "..", "logs", "cleanup.log");

// Ensure directories exist
if (!fs.existsSync(path.dirname(LOG_PATH))) {
  fs.mkdirSync(path.dirname(LOG_PATH), { recursive: true });
}

function log(message) {
  const timestamp = DateTime.now().setZone("Asia/Dhaka").toFormat("yyyy-MM-dd HH:mm:ss ZZZZ");
  const logEntry = `[${timestamp}] ${message}\n`;
  fs.appendFileSync(LOG_PATH, logEntry, "utf-8");
  console.log(logEntry.trim());
}

function parseISO(dtStr) {
  if (!dtStr) return null;
  try {
    return DateTime.fromISO(dtStr);
  } catch (e) {
    return null;
  }
}

function calculateCutoff() {
  const now = DateTime.now().setZone("Asia/Dhaka");
  return now.minus({ days: 7 });
}

function loadNewsData() {
  try {
    if (!fs.existsSync(NEWS_PATH)) return { items: [] };
    const raw = fs.readFileSync(NEWS_PATH, "utf-8");
    return JSON.parse(raw);
  } catch (e) {
    log(`Error loading news data: ${e.message}`);
    return { items: [] };
  }
}

function loadUsedImages() {
  try {
    if (!fs.existsSync(USED_IMAGES_PATH)) return { images: [] };
    const raw = fs.readFileSync(USED_IMAGES_PATH, "utf-8");
    return JSON.parse(raw);
  } catch (e) {
    log(`Error loading used images: ${e.message}`);
    return { images: [] };
  }
}

function writeNewsData(data) {
  try {
    fs.writeFileSync(NEWS_PATH, JSON.stringify(data, null, 2), "utf-8");
    log(`Updated news.json: ${data.count} records remaining`);
  } catch (e) {
    log(`Error writing news data: ${e.message}`);
  }
}

function writeUsedImages(data) {
  try {
    fs.writeFileSync(USED_IMAGES_PATH, JSON.stringify(data, null, 2), "utf-8");
    log(`Updated used-images.json: ${data.images.length} image records`);
  } catch (e) {
    log(`Error writing used images: ${e.message}`);
  }
}

function main() {
  const startTime = DateTime.now();
  log("Starting news cleanup (Rolling 7-day retention)");
  
  const cutoff = calculateCutoff();
  log(`Cutoff time (Asia/Dhaka): ${cutoff.toFormat("yyyy-MM-dd HH:mm:ss")}`);
  
  const newsData = loadNewsData();
  const usedImagesData = loadUsedImages();
  
  const allItems = newsData.items || [];
  const usedImagesSet = new Set(usedImagesData.images || []);
  const activeImagesSet = new Set();
  
  const activeItems = [];
  const expiredItems = [];
  
  for (const item of allItems) {
    const pubDate = parseISO(item.pubDate);
    
    if (!pubDate || !pubDate.isValid) {
      // Invalid or missing timestamp - keep for safety
      activeItems.push(item);
      if (item.image) activeImagesSet.add(item.image);
      continue;
    }
    
    if (pubDate <= cutoff) {
      expiredItems.push(item);
    } else {
      activeItems.push(item);
      if (item.image) activeImagesSet.add(item.image);
    }
  }
  
  const deletedCount = expiredItems.length;
  const retainedCount = activeItems.length;
  
  // Safe image pruning: only remove images from used-images.json if they are not in active news
  const remainingImages = Array.from(usedImagesSet).filter(img => activeImagesSet.has(img));
  
  // Update used-images.json
  writeUsedImages({ images: remainingImages });
  
  // Update news.json
  const newNewsData = {
    ...newsData,
    generatedAt: DateTime.now().setZone("Asia/Dhaka").toISO(),
    count: retainedCount,
    items: activeItems
  };
  writeNewsData(newNewsData);
  
  const duration = DateTime.now().diff(startTime).toFormat("s.SSS");
  log(`Cleanup complete: deleted ${deletedCount} expired items. Retained ${retainedCount} active items. Duration: ${duration}s`);
}

main();
