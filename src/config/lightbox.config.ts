import type { LightboxConfig } from "@/types/lightbox";
export const lightboxConfig = {
  enabled: true,
  loop: true,
  maxZoom: 4,
  zoomStep: 0.25,
  slideshowInterval: 6000,
  autoplay: false,
} as const satisfies LightboxConfig;
