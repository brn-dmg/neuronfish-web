import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old addresses that moved. Exact paths only, so /dikkha-ai/privacy etc. still open. permanent = 308.
  async redirects() {
    return [
      ...["/products/dikkha", "/product/dikkha", "/dikkha-ai"].map((source) => ({ source, destination: "/dikkha", permanent: true })),
      { source: "/product", destination: "/products", permanent: true },
    ];
  },
};

export default nextConfig;
