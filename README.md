<div align="center">

# macOS Web Simulator

**Interactive macOS desktop environment built with React 19, Vite, Tailwind CSS, GSAP, and Framer Motion.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-macinweb.netlify.app-10B981?style=flat-square&logo=netlify&logoColor=white&labelColor=1c1c1e)](https://macinweb.netlify.app/)
[![GitHub Stars](https://img.shields.io/github/stars/LikhithSP/MacOS-Web-Simulator?style=flat-square&logo=github&logoColor=white&label=Stars&labelColor=1c1c1e&color=eab308)](https://github.com/LikhithSP/MacOS-Web-Simulator/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/LikhithSP/MacOS-Web-Simulator?style=flat-square&logo=github&logoColor=white&label=Forks&labelColor=1c1c1e&color=3b82f6)](https://github.com/LikhithSP/MacOS-Web-Simulator/network/members)
[![License: MIT](https://img.shields.io/badge/License-MIT-6e7681?style=flat-square&labelColor=1c1c1e)](LICENSE)

</div>

![preview0](preview/preview.png)
![preview0](preview/preview0.png)
![preview0](preview/prev.png)
![preview1](preview/preview1.png)

---

## Features

- **Boot & Lock Screen** — Power-on animation, lock screen with clock, swipe-to-unlock, and auto-lock after 1 minute of inactivity
- **Editable Lock Screen Profile** — Click the avatar or name on the lock screen to upload a custom photo and rename the user; persisted in localStorage
- **Desktop Environment** — Draggable/resizable windows, right-click context menu, desktop folders and file creation
- **Dock** — Animated magnification effect on hover, app open/minimize indicators, bounce animation on launch
- **Top Bar** — Dynamic app title, Apple menu with lock/sleep/shutdown, dropdown menus, live clock
- **Finder** — Simulated file system with Downloads, Desktop, Documents, and Pictures folders; grid/list view
- **Safari** — Built-in browser with navigation controls
- **Terminal** — Functional terminal emulator
- **Photos / Gallery** — Image gallery with wallpaper setting support
- **Notes** — Apple Notes-style app with iCloud folders, tags, search, and a full editor; auto-saves to localStorage
- **Music / Spotify** — Spotify-integrated music player
- **Settings** — macOS System Settings replica with About This Mac overview
- **Wallpaper Customization** — Change desktop and lock screen wallpapers from the Gallery app

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 7 | Build tool & dev server |
| Tailwind CSS 4 | Styling |
| Framer Motion | Animations |
| GSAP | Advanced animations |
| Radix UI | Accessible UI primitives |
| React RND | Draggable/resizable windows |
| React Spring | Spring-based animations |
| Lucide React | Icons |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/LikhithSP/MacOS-Web-Simulator.git
cd MacOS-Web-Simulator
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

--- 

### Want to Contribute?

Contributions are welcome! 🚀

1. Fork the repository  
2. Create your feature branch

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes

```bash
git commit -m "Add: your feature"
```

4. Push to the branch

```bash
git push origin feature/your-feature-name
```

5. Open a Pull Request



## Project Structure

```
src/
├── App.jsx               # Root component, boot/lock/desktop stage manager
├── app/                  # Individual macOS apps
│   ├── Finder.jsx        # File manager
│   ├── Safari.jsx        # Web browser
│   ├── Terminal.jsx      # Terminal emulator
│   ├── Spotify.jsx       # Music player
│   ├── Gallary.jsx       # Photo gallery
│   ├── Settings.jsx      # System settings
│   ├── Trash.jsx         # Trash bin
│   └── Blogs/
│       └── BlogsSection.jsx  # Notes app

├── components/           # Shared UI components
│   ├── AppWindow.jsx     # Draggable/resizable window shell
│   ├── Dock.jsx          # macOS dock
│   ├── TopBar.jsx        # Menu bar
│   └── ContextMenu.jsx   # Right-click menu
├── layouts/
│   ├── DesktopWindow.jsx # Desktop environment
│   ├── LockScreen.jsx    # Lock screen
│   └── PowerScreen.jsx   # Boot/power screen
└── store/
    └── Appstore.js       # Window management store
```

---

## License

MIT
