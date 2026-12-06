import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old pages, now covered by other pages.
      { source: "/education", destination: "/timeline", permanent: true },
      { source: "/skills", destination: "/cv", permanent: true },
      // Old resume URLs point at the current resume (redirects win over files in public/).
      { source: "/Ved_Chadderwala_SWE.pdf", destination: "/cv", permanent: false },
      { source: "/Ved_Chadderwala_MLE.pdf", destination: "/cv", permanent: false },
    ];
  },
};

export default nextConfig;
