const basePath = process.env.NEXT_BASE_PATH || '';
const assetPrefix = process.env.NEXT_ASSET_PREFIX || basePath;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep development chunks isolated from production/export chunks.
  // This prevents a running dev server from referencing files replaced by `next build`.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  basePath: basePath || undefined,
  assetPrefix: assetPrefix ? assetPrefix : undefined,
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
