import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    /**
     * AVIF önce denenir, desteklemeyen tarayıcı WebP alır.
     * JPEG'e göre ~%50 daha küçük dosya = daha hızlı LCP.
     */
    formats: ["image/avif", "image/webp"],
    // Kart, galeri ve hero için gerçekten kullanılan genişlikler
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },

  // Kaynak haritaları üretimde sunulmasın
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
};

export default nextConfig;
