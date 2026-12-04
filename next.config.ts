import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // About moved into the homepage's left column and #about section.
      { source: "/about", destination: "/#about", permanent: true },
      // Old single resume link, still in people's inboxes.
      {
        source: "/resume/yashraj_fs_engineer.pdf",
        destination: "/resume/yashraj-backend-engineer.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
