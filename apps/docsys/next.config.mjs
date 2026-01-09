import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  /* config options here */
  reactCompiler: true,
  transpilePackages: ["@adminsys/ui"],
  reactStrictMode: true,
  serverExternalPackages: ["typescript", "twoslash"],
};

export default withMDX(config);
