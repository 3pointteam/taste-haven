/** @type {import('next').NextConfig} */
export default {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
    minimumCacheTTL: 86400,
  },
  eslint: { ignoreDuringBuilds: true },
};
