/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // One canonical host. "/" needs its own rule: OpenNext leaves an empty
      // ":path*" unreplaced in the destination.
      {
        source: "/",
        has: [{ type: "host", value: "www.rebellionllp.com" }],
        destination: "https://rebellionllp.com",
        permanent: true,
      },
      {
        source: "/:path+",
        has: [{ type: "host", value: "www.rebellionllp.com" }],
        destination: "https://rebellionllp.com/:path+",
        permanent: true,
      },
      // Old namolabs.in pages. That domain 301s every path to the same path
      // here; each one goes to its closest current page. Old pages with no
      // equivalent return 404 so Google drops them.
      { source: "/apply", destination: "/careers", permanent: true },
      { source: "/career", destination: "/careers", permanent: true },
      { source: "/careers/:path+", destination: "/careers", permanent: true },
      { source: "/team", destination: "/about", permanent: true },
      { source: "/research/:path+", destination: "/research", permanent: true },
      { source: "/contact/:path+", destination: "/contact", permanent: true },
    ];
  },
  async headers() {
    return [
      // Internal tools stay out of search results.
      ...["/admin/:path*", "/task"].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
      // Security headers for all routes
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
      // Long-term immutable cache for Next.js static assets (hashed filenames)
      {
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Cache public assets (images, fonts, icons) for 7 days
      {
        source: "/(.*\\.(?:png|jpg|jpeg|webp|avif|gif|svg|ico|woff|woff2|ttf|otf))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
