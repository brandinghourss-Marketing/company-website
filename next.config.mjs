/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  experimental: {
    // Put the page CSS inside the HTML instead of <link rel="stylesheet"> files: removes the render-blocking CSS
    // requests and one step of the HTML -> CSS -> font chain on a slow phone (PageSpeed, Dec 2026).
    inlineCss: true,
  },
};

export default nextConfig;
