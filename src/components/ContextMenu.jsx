import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiFolder,
  FiRefreshCw,
  FiImage,
  FiInfo,
  FiSettings,
  FiMonitor,
  FiGrid,
  FiPlus,
  FiFile,
  FiCopy,
  FiClipboard,
  FiEye,
  FiEyeOff,
  FiLayout,
} from "react-icons/fi";
import { BsSortDown, BsSortUp, BsGrid3X3, BsLayers } from "react-icons/bs";
import { useAppStore } from "../store/Appstore";
import { WALLPAPERS, DEFAULT_WALLPAPER } from "../constants/wallpapers";

const wallpapers = WALLPAPERS;

export default function ContextMenu({ x, y, onClose, onOpenFinder, hasClipboard, onPaste }) {
  const menuRef = useRef(null);
  const preloadedWallpapers = useRef(new Set());
  const [submenu, setSubmenu] = useState(null);
  const [showWallpaperPicker, setShowWallpaperPicker] = useState(false);
  const [customWallpaper, setCustomWallpaper] = useState(null);
  const [enableDepthEffect, setEnableDepthEffect] = useState(false);
  const [depthSubjectTop, setDepthSubjectTop] = useState(() =>
    parseInt(localStorage.getItem("lockscreen_depth_subject_top") || "30", 10)
  );
  const [showIconsOnDesktop, setShowIconsOnDesktop] = useState(() => {
    return localStorage.getItem("desktop_show_icons") !== "false";
  });
  const [sortBy, setSortBy] = useState(() => {
    return localStorage.getItem("desktop_sort_by") || "name";
  });

  const isDarkMode = useAppStore((state) => state.isDarkMode);

  // Adjust position if menu would go off screen
  const [adjustedPosition, setAdjustedPosition] = useState({ x, y });

  useEffect(() => {
    if (menuRef.current) {
      const rect = menuRef.current.getBoundingClientRect();
      const newX = x + rect.width > window.innerWidth ? window.innerWidth - rect.width - 10 : x;
      const newY = y + rect.height > window.innerHeight ? window.innerHeight - rect.height - 10 : y;
      setAdjustedPosition({ x: newX, y: newY });
    }
  }, [x, y]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      // Don't close if wallpaper picker or apply modal is open
      if (showWallpaperPicker || customWallpaper) return;
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        if (customWallpaper) {
          setCustomWallpaper(null);
        } else if (showWallpaperPicker) {
          setShowWallpaperPicker(false);
        } else {
          onClose();
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose, showWallpaperPicker, customWallpaper]);

  const preloadWallpaper = (src) => {
    if (!src || preloadedWallpapers.current.has(src)) return;
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    if (img.decode) {
      img.decode().catch(() => {});
    }
    preloadedWallpapers.current.add(src);
  };

  const handleRefresh = () => {
    window.location.reload();
    onClose();
  };

  const handleCreateFolder = () => {
    // Count existing folders to create unique name
    const existingFolders = JSON.parse(localStorage.getItem("os_desktop_folders") || "[]");
    const folderCount = existingFolders.length;
    const folderName = folderCount === 0 ? "untitled folder" : `untitled folder ${folderCount + 1}`;
    
    const newFolder = {
      id: `folder_${Date.now()}`,
      name: folderName,
      type: "folder",
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    localStorage.setItem("os_desktop_folders", JSON.stringify([...existingFolders, newFolder]));

    // Dispatch event to notify desktop
    window.dispatchEvent(new CustomEvent("os_folder_created", { detail: newFolder }));

    onClose();
  };

  const handleCreateFile = () => {
    const fileName = `Untitled ${Date.now()}.txt`;
    const newFile = {
      id: `file_${Date.now()}`,
      name: fileName,
      type: "file",
      content: "",
      createdAt: new Date().toISOString(),
    };

    const existingFiles = JSON.parse(localStorage.getItem("os_desktop_files") || "[]");
    localStorage.setItem("os_desktop_files", JSON.stringify([...existingFiles, newFile]));

    window.dispatchEvent(new CustomEvent("os_file_created", { detail: newFile }));
    onClose();
  };

  const handleChangeWallpaper = (wallpaper) => {
    preloadWallpaper(wallpaper.src);
    setEnableDepthEffect(false);
    setCustomWallpaper(wallpaper.src);
  };

  const applyWallpaperTarget = (src, target, withDepth = false, subjectTop = 30) => {
    preloadWallpaper(src);
    if (target === "desktop" || target === "both") {
      localStorage.setItem("desktop_wallpaper", src);
      window.dispatchEvent(new CustomEvent("wallpaperChanged", { detail: src }));
    }
    if (target === "lockscreen" || target === "both") {
      localStorage.setItem("lockscreen_wallpaper", src);
      localStorage.setItem("lockscreen_depth_effect", withDepth ? "true" : "false");
      if (withDepth) {
        localStorage.setItem("lockscreen_depth_subject_top", String(subjectTop));
      }
      window.dispatchEvent(new Event("lockscreenDepthChanged"));
    }
  };

  const compressDataUrl = (dataUrl, maxWidth = 1600, maxHeight = 900, quality = 0.72) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        let width = img.width;
        let height = img.height;
        const scale = Math.min(1, maxWidth / width, maxHeight / height);
        width = Math.max(1, Math.round(width * scale));
        height = Math.max(1, Math.round(height * scale));

        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);

        let result = canvas.toDataURL("image/webp", quality);
        if (!result.startsWith("data:image/webp")) {
          result = canvas.toDataURL("image/jpeg", quality);
        }
        resolve(result);
      };
      img.onerror = reject;
      img.src = dataUrl;
    });
  };

  const saveCustomWallpaper = async (dataUrl, target) => {
    const attempts = dataUrl.startsWith("data:")
      ? [
          dataUrl,
          await compressDataUrl(dataUrl, 1280, 720, 0.65).catch(() => dataUrl),
          await compressDataUrl(dataUrl, 1024, 576, 0.5).catch(() => dataUrl),
        ]
      : [dataUrl];

    for (const candidate of attempts) {
      try {
        applyWallpaperTarget(candidate, target, enableDepthEffect, depthSubjectTop);
        setCustomWallpaper(null);
        setShowWallpaperPicker(false);
        onClose();
        return;
      } catch (error) {
        console.warn("Wallpaper save retry due to storage quota:", error);
      }
    }

    // Fallback: apply for current session even if localStorage is full
    if (target === "desktop" || target === "both") {
      window.dispatchEvent(new CustomEvent("wallpaperChanged", { detail: attempts[attempts.length - 1] }));
    }
    if (target === "lockscreen" || target === "both") {
      localStorage.setItem("lockscreen_depth_effect", enableDepthEffect ? "true" : "false");
      if (enableDepthEffect) {
        localStorage.setItem("lockscreen_depth_subject_top", String(depthSubjectTop));
      }
      window.dispatchEvent(new Event("lockscreenDepthChanged"));
    }
    setCustomWallpaper(null);
    setShowWallpaperPicker(false);
    onClose();
  };

  const handleCustomWallpaper = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const compressed = await compressDataUrl(event.target.result, 1600, 900, 0.75);
          setCustomWallpaper(compressed);
        } catch (err) {
          console.error("Error preparing compressed wallpaper:", err);
          alert("The image could not be processed. Please try a different image.");
        }
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const handleToggleIcons = () => {
    const newValue = !showIconsOnDesktop;
    setShowIconsOnDesktop(newValue);
    localStorage.setItem("desktop_show_icons", newValue.toString());
    window.dispatchEvent(new Event("desktopIconsChanged"));
    onClose();
  };

  const handleSortBy = (sortType) => {
    setSortBy(sortType);
    localStorage.setItem("desktop_sort_by", sortType);
    window.dispatchEvent(new CustomEvent("desktopSortChanged", { detail: sortType }));
    setSubmenu(null);
    onClose();
  };


  const handleGetInfo = () => {
    alert(`Desktop Information\n\nScreen: ${window.innerWidth}x${window.innerHeight}\nUser Agent: ${navigator.userAgent.substring(0, 50)}...`);
    onClose();
  };

  const menuItems = [
    {
      label: "New Folder",
      icon: FiFolder,
      onClick: handleCreateFolder,
      shortcut: "⇧⌘N",
    },
    {
      label: "New File",
      icon: FiFile,
      onClick: handleCreateFile,
    },
    hasClipboard ? {
      label: "Paste",
      icon: FiClipboard,
      onClick: onPaste,
      shortcut: "⌘V",
    } : null,
    { divider: true },
    {
      label: "Get Info",
      icon: FiInfo,
      onClick: handleGetInfo,
      shortcut: "⌘I",
    },
    { divider: true },
    {
      label: "Change Wallpaper...",
      icon: FiImage,
      onClick: () => setShowWallpaperPicker(true),
    },
    {
      label: "Edit Widgets...",
      icon: FiLayout,
      onClick: () => {
        window.dispatchEvent(new Event("os_edit_widgets"));
        onClose();
      },
    },
    {
      label: showIconsOnDesktop ? "Hide Desktop Icons" : "Show Desktop Icons",
      icon: showIconsOnDesktop ? FiEyeOff : FiEye,
      onClick: handleToggleIcons,
    },
    {
      label: "Sort By",
      icon: BsSortDown,
      submenu: [
        { label: "Name", onClick: () => handleSortBy("name"), checked: sortBy === "name" },
        { label: "Date Created", onClick: () => handleSortBy("date"), checked: sortBy === "date" },
        { label: "Size", onClick: () => handleSortBy("size"), checked: sortBy === "size" },
        { label: "Kind", onClick: () => handleSortBy("kind"), checked: sortBy === "kind" },
      ],
    },
    {
      label: "Clean Up",
      icon: BsGrid3X3,
      onClick: () => {
        window.dispatchEvent(new Event("desktopCleanup"));
        onClose();
      },
    },

    {
      label: "Open in Finder",
      icon: FiFolder,
      onClick: () => {
        if (onOpenFinder) onOpenFinder("/desktop");
        onClose();
      },
    },
    { divider: true },
    {
      label: "Refresh",
      icon: FiRefreshCw,
      onClick: handleRefresh,
      shortcut: "⌘R",
    },
  ].filter(Boolean);

  return (
    <>
      {/* Only show context menu when wallpaper picker is not open */}
      {!showWallpaperPicker && (
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.1 }}
          onMouseDown={(e) => e.stopPropagation()}
          className={`fixed z-9999 min-w-[220px] py-1.5 px-1 rounded-xl shadow-2xl border backdrop-blur-xl transition-all duration-300 ${isDarkMode ? 'border-white/10' : 'border-black/[0.08] border-white/60'}`}
          style={{
            left: adjustedPosition.x,
            top: adjustedPosition.y,
            background: isDarkMode ? "rgba(18, 18, 18, 0.75)" : "rgba(245, 245, 247, 0.72)",
            boxShadow: isDarkMode 
              ? "0 10px 40px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(255,255,255,0.08)" 
              : "0 10px 30px rgba(0,0,0,0.06), inset 0 0 0 1px rgba(255,255,255,0.6)"
          }}
        >
        {menuItems.map((item, index) => {
          if (item.divider) {
            return (
              <div
                key={index}
                className={`h-px my-1 mx-2 ${isDarkMode ? 'bg-white/10' : 'bg-black/5'}`}
              />
            );
          }

          return (
            <div
              key={index}
              className="relative"
              onMouseEnter={() => item.submenu && setSubmenu(index)}
              onMouseLeave={() => !item.submenu && setSubmenu(null)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  item.onClick();
                }}
                className={`w-full px-3 py-1.5 flex items-center gap-3 hover:bg-[#007aff] hover:text-white transition-colors text-sm rounded-lg group ${isDarkMode ? 'text-white/90' : 'text-gray-900'}`}
              >
                <item.icon className={`w-4 h-4 transition-colors ${isDarkMode ? 'text-white/60 group-hover:text-white' : 'text-gray-500 group-hover:text-white'}`} />
                <span className="flex-1 text-left">{item.label}</span>
                {item.shortcut && (
                  <span className={`text-xs transition-colors ${isDarkMode ? 'text-white/45 group-hover:text-white/80' : 'text-gray-500 group-hover:text-white/80'}`}>{item.shortcut}</span>
                )}
                {item.submenu && (
                  <span className={`transition-colors ${isDarkMode ? 'text-white/45 group-hover:text-white/80' : 'text-gray-400 group-hover:text-white/80'}`}>▶</span>
                )}
              </button>

              {/* Submenu */}
              {item.submenu && submenu === index && (
                <motion.div
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`absolute left-full top-0 ml-1 min-w-[150px] py-1 px-1 rounded-xl shadow-2xl border backdrop-blur-xl ${isDarkMode ? 'border-white/10' : 'border-black/[0.08] border-white/60'}`}
                  style={{
                    background: isDarkMode ? "rgba(18, 18, 18, 0.75)" : "rgba(245, 245, 247, 0.72)",
                    boxShadow: isDarkMode 
                      ? "0 10px 40px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(255,255,255,0.08)" 
                      : "0 10px 30px rgba(0,0,0,0.06), inset 0 0 0 1px rgba(255,255,255,0.6)"
                  }}
                >
                  {item.submenu.map((subItem, subIndex) => (
                    <button
                      key={subIndex}
                      onClick={subItem.onClick}
                      className={`w-full px-3 py-1.5 flex items-center gap-2 hover:bg-[#007aff] hover:text-white transition-colors text-sm rounded-lg ${isDarkMode ? 'text-white/90' : 'text-gray-900'}`}
                    >
                      {subItem.checked && <span className={isDarkMode ? "text-blue-400" : "text-blue-600"}>✓</span>}
                      <span className={subItem.checked ? "" : "pl-5"}>{subItem.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          );
        })}
        </motion.div>
      )}

      {/* Wallpaper Picker Modal */}
      <AnimatePresence>
        {showWallpaperPicker && (
          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.08, ease: "linear" }}
            className="fixed inset-0 z-10000 flex items-center justify-center bg-black/40"
            onClick={() => {
              setShowWallpaperPicker(false);
              onClose();
            }}
          >
            <motion.div
              initial={false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className={`rounded-2xl p-6 w-[600px] max-h-[80vh] overflow-y-auto border shadow-2xl scroll-smooth scrollbar-light backdrop-blur-xl ${isDarkMode ? 'border-white/10' : 'border-white/25'}`}
              style={{
                background: isDarkMode ? "rgba(20, 20, 20, 0.8)" : "rgba(255, 255, 255, 0.65)",
                boxShadow: isDarkMode 
                  ? "0 10px 40px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(255,255,255,0.08)" 
                  : "0 10px 40px rgba(0,0,0,0.15), inset 0 0 0 1px rgba(255,255,255,0.35)"
              }}
            >
              <h2 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Choose Wallpaper</h2>
              
              <div className="grid grid-cols-3 gap-4 mb-4">
                {wallpapers.map((wp) => (
                  <button
                    key={wp.id}
                    onClick={() => handleChangeWallpaper(wp)}
                    onMouseEnter={() => preloadWallpaper(wp.src)}
                    className="group relative aspect-video rounded-lg overflow-hidden border-2 border-transparent hover:border-blue-500 hover:scale-[1.02] active:scale-95 transition-all duration-200 ease-out cursor-pointer transform-gpu will-change-transform shadow-sm hover:shadow-md"
                  >
                    <img
                      src={wp.thumb}
                      alt={wp.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transform-gpu"
                      onError={(e) => {
                        if (e.currentTarget.src !== wp.src) {
                          e.currentTarget.src = wp.src;
                        } else {
                          e.currentTarget.src = DEFAULT_WALLPAPER;
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleCustomWallpaper}
                  className="flex-1 py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <FiPlus className="w-4 h-4" />
                  Choose from Files...
                </button>
                <button
                  onClick={() => {
                    setShowWallpaperPicker(false);
                    onClose();
                  }}
                  className={`py-2 px-6 rounded-lg text-sm font-medium transition-colors ${isDarkMode ? 'bg-white/10 hover:bg-white/15 text-white' : 'bg-black/10 hover:bg-black/15 text-gray-800'}`}
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {customWallpaper && (
          <motion.div
            className="fixed inset-0 z-[10002] flex items-center justify-center bg-black/35 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              setCustomWallpaper(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              className={`w-[360px] overflow-hidden rounded-2xl border p-5 shadow-2xl ${isDarkMode ? "border-white/10 bg-[#202124]/95 text-white" : "border-white/60 bg-white/95 text-zinc-800"}`}
            >
              <h2 className="text-center text-[17px] font-semibold">Apply Wallpaper</h2>
              <p className={`mt-1 text-center text-[12px] ${isDarkMode ? "text-white/60" : "text-zinc-500"}`}>
                Where would you like to use this image?
              </p>
              <div className="mt-4 flex gap-3">
                {/* Normal Preview Card */}
                <button
                  type="button"
                  onClick={() => setEnableDepthEffect(false)}
                  className={`flex-1 rounded-xl overflow-hidden border-2 relative transition-all duration-200 cursor-pointer ${
                    !enableDepthEffect
                      ? "border-[#007AFF] shadow-[0_0_0_1px_#007AFF]"
                      : isDarkMode ? "border-white/10 hover:border-white/20 bg-white/[0.02]" : "border-black/10 hover:border-black/20 bg-black/[0.01]"
                  }`}
                >
                  {!enableDepthEffect && (
                    <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#007AFF] rounded-full flex items-center justify-center text-white shadow-md z-10">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-2.5 h-2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  )}
                  <div className="aspect-[16/10] relative overflow-hidden bg-black rounded-t-[10px]">
                    <img src={customWallpaper} className="w-full h-full object-cover" alt="Normal preview" />
                    <div className="absolute top-[12%] left-0 right-0 text-center" style={{ zIndex: 3 }}>
                      <div className="text-white/75 text-[4px] font-semibold tracking-wide" style={{ textShadow: "0 0.5px 1.5px rgba(0,0,0,0.5)" }}>Wednesday, June 19</div>
                      <div className="text-white/75 text-[15px] font-medium leading-none mt-0" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif", textShadow: "0 0.5px 2px rgba(0,0,0,0.4)" }}>12:45</div>
                    </div>
                  </div>
                  <div className={`py-1.5 text-center text-[11px] font-medium ${isDarkMode ? "text-white/85 bg-white/[0.03]" : "text-zinc-700 bg-black/[0.02]"}`}>
                    Normal
                  </div>
                </button>

                {/* Depth Effect Preview Card */}
                <button
                  type="button"
                  onClick={() => setEnableDepthEffect(true)}
                  className={`flex-1 rounded-xl overflow-hidden border-2 relative transition-all duration-200 cursor-pointer ${
                    enableDepthEffect
                      ? "border-[#007AFF] shadow-[0_0_0_1px_#007AFF]"
                      : isDarkMode ? "border-white/10 hover:border-white/20 bg-white/[0.02]" : "border-black/10 hover:border-black/20 bg-black/[0.01]"
                  }`}
                >
                  {enableDepthEffect && (
                    <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#007AFF] rounded-full flex items-center justify-center text-white shadow-md z-10">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-2.5 h-2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  )}
                  <div className="aspect-[16/10] relative overflow-hidden bg-black rounded-t-[10px]">
                    <img src={customWallpaper} className="w-full h-full object-cover" alt="Depth preview bg" />
                    <div className="absolute inset-0 bg-black/45 pointer-events-none" style={{
                      zIndex: 1,
                      WebkitMaskImage: `linear-gradient(to bottom, black ${depthSubjectTop - 5}%, transparent ${depthSubjectTop + 8}%)`,
                      maskImage: `linear-gradient(to bottom, black ${depthSubjectTop - 5}%, transparent ${depthSubjectTop + 8}%)`,
                    }} />
                    <div className="absolute top-[12%] left-0 right-0 text-center" style={{ zIndex: 2 }}>
                      <div className="text-white/75 text-[4px] font-semibold tracking-wide" style={{ textShadow: "0 0.5px 1.5px rgba(0,0,0,0.5)" }}>Wednesday, June 19</div>
                      <div className="text-white/75 text-[15px] font-medium leading-none mt-0" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif", textShadow: "0 0.5px 2px rgba(0,0,0,0.4)" }}>12:45</div>
                    </div>
                    <div className="absolute inset-0" style={{
                      backgroundImage: `url('${customWallpaper}')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      zIndex: 3,
                      WebkitMaskImage: `linear-gradient(to bottom, transparent ${depthSubjectTop - 5}%, black ${depthSubjectTop + 8}%)`,
                      maskImage: `linear-gradient(to bottom, transparent ${depthSubjectTop - 5}%, black ${depthSubjectTop + 8}%)`,
                    }} />
                  </div>
                  <div className={`py-1.5 text-center text-[11px] font-medium flex items-center justify-center gap-1.5 ${isDarkMode ? "text-white/85 bg-white/[0.03]" : "text-zinc-700 bg-black/[0.02]"}`}>
                    <BsLayers size={10} />
                    Depth Effect
                  </div>
                </button>
              </div>

              {/* Subject Position Slider (shown when Depth Effect is selected) */}
              <div className={`transition-all duration-200 overflow-hidden ${enableDepthEffect ? "max-h-[80px] opacity-100 mt-3" : "max-h-0 opacity-0 pointer-events-none mt-0"}`}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-[11px] font-medium ${isDarkMode ? "text-white/60" : "text-zinc-500"}`}>Subject Position</span>
                  <span className={`text-[10px] font-mono font-semibold ${isDarkMode ? "text-white/50" : "text-zinc-500"}`}>{depthSubjectTop}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={depthSubjectTop}
                  onChange={(e) => setDepthSubjectTop(Number(e.target.value))}
                  className="w-full h-1 rounded-full appearance-none cursor-pointer outline-none"
                  style={{
                    background: `linear-gradient(to right, #007AFF 0%, #007AFF ${((depthSubjectTop - 5) / 45) * 100}%, ${isDarkMode ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.1)"} ${((depthSubjectTop - 5) / 45) * 100}%, ${isDarkMode ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.1)"} 100%)`
                  }}
                />
                <div className="flex justify-between mt-1">
                  <span className={`text-[9px] font-medium ${isDarkMode ? "text-white/30" : "text-zinc-400"}`}>Less</span>
                  <span className={`text-[9px] font-medium ${isDarkMode ? "text-white/30" : "text-zinc-400"}`}>More</span>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  ["desktop", "Home Screen", <FiMonitor className="h-4 w-4" />],
                  ["lockscreen", "Lock Screen", <FiEye className="h-4 w-4" />],
                  ["both", "Both", <BsLayers className="h-4 w-4" />],
                ].map(([target, label, icon]) => (
                  <button
                    key={target}
                    onClick={() => saveCustomWallpaper(customWallpaper, target)}
                    className={`flex min-h-[62px] flex-col items-center justify-center gap-1 rounded-xl border text-[11px] font-medium transition-colors ${isDarkMode ? "border-white/10 bg-white/10 hover:bg-white/20" : "border-black/10 bg-black/5 hover:bg-black/10"}`}
                  >
                    {icon}
                    {label}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setCustomWallpaper(null)}
                className={`mt-3 w-full rounded-lg py-2 text-[12px] font-medium ${isDarkMode ? "text-white/60 hover:bg-white/10" : "text-zinc-500 hover:bg-black/5"}`}
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
