/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,

  // https://static.independent.co.uk/s3fs-public/thumbnails/image/2018/01/12/12/healthy-avo-food.jpg

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'static.independent.co.uk',
        
      },
    ],
  },
};

export default nextConfig;
