
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/onlyme275",
  trailingSlash: true,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
