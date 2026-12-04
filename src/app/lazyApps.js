import { lazy } from "react";

export const LazySafari = lazy(() =>
  import("./Safari").then((mod) => ({ default: mod.Safari }))
);
export const LazySpotify = lazy(() => import("./Spotify"));
export const LazySettings = lazy(() => import("./Settings"));
export const LazyMacGallery = lazy(() => import("./Gallary"));
export const LazyContactsApp = lazy(() => import("./Contacts"));
export const LazyBlogs = lazy(() => import("./Blogs/BlogsSection.jsx"));
export const LazyFinder = lazy(() => import("./Finder"));
export const LazyTrash = lazy(() => import("./Trash"));
export const LazyLaunchpad = lazy(() => import("./Launchpad"));
export const LazyMessages = lazy(() => import("./Messages"));
export const LazyMail = lazy(() => import("./Mail"));
export const LazyMaps = lazy(() => import("./Maps"));
export const LazyFaceTime = lazy(() => import("./FaceTime"));
export const LazyPhoneApp = lazy(() => import("./Phone"));
export const LazyCalendarApp = lazy(() => import("./Calendar"));
export const LazyRemindersApp = lazy(() => import("./Reminders"));
export const LazyTextEdit = lazy(() => import("./TextEdit"));
export const LazyPDFViewer = lazy(() => import("./PDFViewer"));
