const WALLPAPER_FILES = [
  "11-0-Big-Sur-Day-6k.webp",
  "1175801.webp",
  "13-Ventura-Light.webp",
  "15-inch-MacBook-Air-wallpaper-1.webp",
  "25735733.webp",
  "25735734.webp",
  "26-Tahoe-Beach-Dawn-thumb.webp",
  "26-Tahoe-Light-6K-thumb.webp",
  "451898.webp",
  "FGrad_Feb21_Mac.webp",
  "GoldenGate_6k.webp",
  "Golden_Dark_6k.webp",
  "GtB-Ex7WYAA9yAD.webp",
  "HJv1q-1bAAAxn-W.webp",
  "HKT-kq1W8AA8dat.webp",
  "HKfYptPbkAArZ5W.webp",
  "big-sur-mountains-night-dark-macos-big-sur-stock-california-6016x6016-1493.webp",
  "chris-brignola-n7n-nkadHRM-unsplash.webp",
  "five.webp",
  "formula-1-formula-cars-ferrari-ferrari-f1-ferrari-formula-1-hd-wallpaper-79f662068bca0f4ad0cb02dae8b765b3.webp",
  "golden-gate-bridge-san-francicso-lg.webp",
  "macOS-Catalina-Dark-Mode.webp",
  "macOS-Sonoma-light.webp",
  "macOS-Sonomaa-dark.webp",
  "macos-big-sur-stock-night-lone-tree-sedimentary-rocks-6016x6016-3776.webp",
  "three.webp",
];

const getWallpaperName = (fileName) => {
  const stem = fileName.replace(/\.[^.]+$/, "");
  return stem.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
};

export const DEFAULT_WALLPAPER = "/Wallpaper/GoldenGate_6k.webp";

export const WALLPAPERS = WALLPAPER_FILES.map((fileName) => ({
  id: `/Wallpaper/${fileName}`,
  name: getWallpaperName(fileName),
  src: `/Wallpaper/${fileName}`,
  thumb: `/Wallpaper/thumbs/${fileName}`,
})).sort((a, b) => a.name.localeCompare(b.name));

const VALID_BY_STEM = new Map(
  WALLPAPER_FILES.map((fileName) => [
    fileName.replace(/\.[^.]+$/, ""),
    `/Wallpaper/${fileName}`,
  ])
);

const THUMB_BY_SRC = new Map(
  WALLPAPER_FILES.map((fileName) => [
    `/Wallpaper/${fileName}`,
    `/Wallpaper/thumbs/${fileName}`,
  ])
);

/**
 * Normalizes legacy localStorage wallpaper paths (.png/.jpg/.jpeg) to optimized .webp paths.
 */
export function normalizeWallpaperPath(path) {
  if (!path || typeof path !== "string") return DEFAULT_WALLPAPER;
  if (path.startsWith("data:") || path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (path.startsWith("/Wallpaper/")) {
    const clean = path.split("?")[0].replace("/Wallpaper/thumbs/", "").replace("/Wallpaper/", "");
    const stem = clean.replace(/\.[^.]+$/, "");
    return VALID_BY_STEM.get(stem) || DEFAULT_WALLPAPER;
  }
  return path;
}

/**
 * Returns the small thumbnail path for a built-in wallpaper, or the original src for custom images.
 */
export function getWallpaperThumb(src) {
  const normalized = normalizeWallpaperPath(src);
  return THUMB_BY_SRC.get(normalized) || normalized;
}
