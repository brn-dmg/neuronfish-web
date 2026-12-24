import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old Dikkha page moved to /dikkha. permanent = 308.
  async redirects() {
    return ["/products/dikkha", "/product/dikkha"].map((source) => ({ source, destination: "/dikkha", permanent: true }));
  },
};

export default nextConfig;
