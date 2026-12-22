import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const withMDX = createMDX({});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.1.38"],
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  // The AI mock interview was removed; old links and installed-app shortcuts still point here.
  async redirects() {
    return [{ source: "/interview-prep/mock-interview", destination: "/interview-prep", permanent: false }];
  },
  // The article page reads MDX sources at runtime to build its table of contents.
  outputFileTracingIncludes: {
    "/blog/[slug]": ["./content/blog/*.mdx"],
  },
};

export default withMDX(nextConfig);
