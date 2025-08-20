import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images:{remotePatterns:[
    {
      protocol:'https',
      hostname:"images.pexels.com"
    },
    {
      protocol:'https',
      hostname:'dmzfklpzvyhdndowafzg.supabase.co'
    },
    {
      protocol:'https',
      hostname:'img.clerk.com'
    }
  ]}
};

export default nextConfig;
