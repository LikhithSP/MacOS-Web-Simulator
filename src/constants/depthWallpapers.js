/**
 * Depth Wallpaper Presets
 * 
 * Maps wallpaper paths to their optimal depth effect settings.
 * `subjectTop` is the percentage from the TOP of the screen where the
 * foreground subject starts becoming visible (via gradient mask).
 * 
 * Lower values = subject extends higher up (more clock overlap).
 * Higher values = subject stays lower (less overlap).
 */

import { normalizeWallpaperPath } from "./wallpapers";

export const depthPresets = {
  "/Wallpaper/big-sur-mountains-night-dark-macos-big-sur-stock-california-6016x6016-1493.webp": {
    name: "Big Sur Mountains Night",
    subjectTop: 26,
    suitable: true,
  },
  "/Wallpaper/macos-big-sur-stock-night-lone-tree-sedimentary-rocks-6016x6016-3776.webp": {
    name: "Big Sur Lone Tree",
    subjectTop: 30,
    suitable: true,
  },
  "/Wallpaper/11-0-Big-Sur-Day-6k.webp": {
    name: "Big Sur Day",
    subjectTop: 28,
    suitable: true,
  },
  "/Wallpaper/GoldenGate_6k.webp": {
    name: "Golden Gate",
    subjectTop: 34,
    suitable: true,
  },
  "/Wallpaper/Golden_Dark_6k.webp": {
    name: "Golden Gate Dark",
    subjectTop: 34,
    suitable: true,
  },
  "/Wallpaper/golden-gate-bridge-san-francicso-lg.webp": {
    name: "Golden Gate Bridge",
    subjectTop: 36,
    suitable: true,
  },
  "/Wallpaper/13-Ventura-Light.webp": {
    name: "Ventura Light",
    subjectTop: 30,
    suitable: true,
  },
  "/Wallpaper/macOS-Catalina-Dark-Mode.webp": {
    name: "Catalina Dark",
    subjectTop: 32,
    suitable: true,
  },
  "/Wallpaper/26-Tahoe-Beach-Dawn-thumb.webp": {
    name: "Tahoe Beach Dawn",
    subjectTop: 35,
    suitable: true,
  },
  "/Wallpaper/26-Tahoe-Light-6K-thumb.webp": {
    name: "Tahoe Light",
    subjectTop: 32,
    suitable: true,
  },
  "/Wallpaper/chris-brignola-n7n-nkadHRM-unsplash.webp": {
    name: "Mountain Landscape",
    subjectTop: 28,
    suitable: true,
  },
  "/Wallpaper/formula-1-formula-cars-ferrari-ferrari-f1-ferrari-formula-1-hd-wallpaper-79f662068bca0f4ad0cb02dae8b765b3.webp": {
    name: "Formula 1",
    subjectTop: 40,
    suitable: true,
  },
  "/Wallpaper/macOS-Sonoma-light.webp": {
    name: "Sonoma Light",
    subjectTop: 30,
    suitable: true,
  },
  "/Wallpaper/macOS-Sonomaa-dark.webp": {
    name: "Sonoma Dark",
    subjectTop: 30,
    suitable: true,
  },
  "/Wallpaper/depth-mountain-peak.png": {
    name: "Depth Mountain Peak",
    subjectTop: 25,
    suitable: true,
    recommended: true,
  },
};

/**
 * Get the depth preset for a given wallpaper path.
 * Returns the preset if found, or a default preset.
 */
export const getDepthPreset = (wallpaperPath) => {
  const normalized = normalizeWallpaperPath(wallpaperPath);
  return depthPresets[normalized] || {
    name: "Custom",
    subjectTop: 30,
    suitable: true,
  };
};

/**
 * Check if a wallpaper has a depth-ready preset.
 */
export const hasDepthPreset = (wallpaperPath) => {
  const normalized = normalizeWallpaperPath(wallpaperPath);
  return normalized in depthPresets;
};
