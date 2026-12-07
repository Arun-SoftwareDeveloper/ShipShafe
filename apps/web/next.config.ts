import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@shipshape/shared-types'],
};

export default nextConfig;
