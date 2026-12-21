"use client";

import { useEffect } from "react";

/** Registers the service worker (public/sw.js) of the built site, for offline use and installation as an app */
export default function ServiceWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch((error: unknown) => {
        console.error("Service worker registration failed:", error);
      });
    }
  }, []);

  return null;
}
