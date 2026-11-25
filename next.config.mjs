/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `pnpm build` writes a plain HTML site to out/, no server needed.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
