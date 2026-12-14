/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { remotePatterns: [
    { protocol: "https", hostname: "files.selar.co" },
    { protocol: "https", hostname: "**.code.run" }
  ] }
};
export default nextConfig;
