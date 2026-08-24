const nextConfig = {
  output: "standalone",

  allowedDevOrigins: [
    "192.168.1.6",
  ],

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;