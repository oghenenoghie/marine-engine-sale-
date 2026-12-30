const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  reactStrictMode: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/cloudinary-loader.ts",
  },
  eslint: {
    dirs: ["app", "components", "lib", "types"],
  },
  async redirects() {
    return [
      // Bunkering Tankers became one configuration of the broader Tanker Vessels line.
      { source: "/rentals/bunkering-tankers", destination: "/rentals/tanker-vessels", permanent: true },
    ];
  },
};

export default nextConfig;
