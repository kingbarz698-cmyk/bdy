const nextConfig = {
  compress: true,

  allowedDevOrigins: [
    "192.168.1.6",
  ],

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
