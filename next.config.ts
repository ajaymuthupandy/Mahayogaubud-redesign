import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // One modern format and a short list of widths keep the number of
    // optimised copies (and Vercel image-optimisation usage) low.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
    imageSizes: [128, 256, 384],
    qualities: [70, 80],
    minimumCacheTTL: 31536000,
  },
};

export default nextConfig;
