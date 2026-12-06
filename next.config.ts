import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.profileon.ru" }],
        destination: "https://profileon.ru/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
