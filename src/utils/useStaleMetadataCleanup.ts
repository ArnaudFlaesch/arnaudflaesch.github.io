"use client";

import { useEffect } from "react";

const metaKey = (meta: HTMLMetaElement) => meta.getAttribute("name") ?? meta.getAttribute("property");

// React sets __reactFiber$<id> on the DOM nodes it renders or adopts during hydration
const isOwnedByReact = (node: Node) => Object.keys(node).some((key) => key.startsWith("__reactFiber$"));

/**
 * When the first client-side navigation happens before React has adopted the server-rendered <meta> tags (a click
 * right after the page loads), Next.js inserts the new page's tags but leaves those ones in <head>, so selectors pick
 * up the previous page's values. This removes each of them as soon as a tag with the same name/property replaces it.
 * Tags adopted by React are left to React, which removes them itself: removing them here would make it crash.
 */
export function useStaleMetadataCleanup() {
  useEffect(() => {
    const serverRendered = new Set(document.head.querySelectorAll<HTMLMetaElement>("meta[name], meta[property]"));

    const observer = new MutationObserver((mutations) => {
      const addedKeys = new Set(
        mutations
          .flatMap((mutation) => [...mutation.addedNodes])
          .filter((node) => node instanceof HTMLMetaElement)
          .map(metaKey)
      );
      for (const meta of serverRendered) {
        if (!meta.isConnected || isOwnedByReact(meta)) {
          serverRendered.delete(meta);
        } else if (addedKeys.has(metaKey(meta))) {
          meta.remove();
          serverRendered.delete(meta);
        }
      }
      if (serverRendered.size === 0) {
        observer.disconnect();
      }
    });

    observer.observe(document.head, { childList: true });
    return () => observer.disconnect();
  }, []);
}
