/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Keep in sync with app/libs/imageUrl.ts
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
};

module.exports = nextConfig;
