import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Old URLs → new IA: old Solutions pages became Features, Resources became Documentation */
  async redirects() {
    return [
      // Retired solution slugs from the old site → their feature pages
      { source: "/solutions/unified-inbox", destination: "/features/unified-inbox", permanent: true },
      { source: "/solutions/order-management", destination: "/features/chat-to-order", permanent: true },
      { source: "/solutions/courier-delivery", destination: "/features/courier-tracking", permanent: true },
      { source: "/solutions/customer-retention", destination: "/features/customer-groups", permanent: true },
      { source: "/solutions/ai-assistant", destination: "/features/ai-agent", permanent: true },
      { source: "/solutions/growth-tools", destination: "/features#level-4", permanent: true },
      { source: "/resources", destination: "/docs", permanent: true },
      { source: "/resources/:slug", destination: "/docs/:slug", permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
