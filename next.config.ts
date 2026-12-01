import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first, WebP fallback (the default is WebP only).
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // /areas is now the area hub page. Any old /areas/<town> URLs fold into it.
      { source: "/areas/:slug+", destination: "/areas", permanent: true },
      // The old gallery URL now points at the Recent work page (Dec 2026)
      { source: "/gallery", destination: "/recent-work", permanent: true },
    ];
  },
};

export default nextConfig;
