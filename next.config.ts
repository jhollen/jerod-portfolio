import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/Jerod-Hollen-Resume.pdf",
        destination: "/Jerod_Hollen_Master_Solutions_Resume.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
