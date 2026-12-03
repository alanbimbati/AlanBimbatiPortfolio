// NSITE=1 builds a static copy for nsite (Nostr + Blossom), which has no server.
const nsite = process.env.NSITE === "1";

/** @type {import('next').NextConfig} */
const nextConfig = nsite
    ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
    : {};

export default nextConfig;
