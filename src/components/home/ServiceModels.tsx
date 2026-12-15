"use client";

import { useEffect } from "react";

/* Swaps the service illustrations for live 3D models as they come near the
   screen. Devices without a cursor keep the images: there is nothing to hover,
   so they should not pay for the 3D. */
export function ServiceModels() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const hosts = Array.from(document.querySelectorAll<HTMLElement>("#capabilities [data-model]"));
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        import("./service-models")
          .then(({ mountServiceModels }) => {
            if (!cancelled) dispose = mountServiceModels(hosts);
          })
          .catch(() => {
            /* Chunk failed to load: the images remain. */
          });
      },
      { rootMargin: "300px" },
    );
    hosts.forEach((h) => io.observe(h));
    return () => {
      cancelled = true;
      io.disconnect();
      dispose?.();
    };
  }, []);
  return null;
}
