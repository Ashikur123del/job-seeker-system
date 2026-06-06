/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // এই ডাবল স্টার (**) মানে পৃথিবীর সব HTTPS ওয়েবসাইট থেকে ইমেজ লোড হবে
      },
      {
        protocol: 'http',
        hostname: '**', // এটি HTTP ওয়েবসাইটের ইমেজের জন্য (নিরাপত্তার জন্য দিতে পারেন)
      },
    ],
  },
};

export default nextConfig;