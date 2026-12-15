// Small WebP copies made by scripts/optimize-images.mjs: "/a/b.jpg" + 480 -> "/a/b-480.webp".
// Only use it for images that script covers (brand logo, portfolio, tools, the hand-*.jpg pictures).
export const webp = (src, w) => (/\.(jpe?g|png|webp)$/i.test(src) ? src.replace(/\.(jpe?g|png|webp)$/i, `-${w}.webp`) : src);

// portfolio screenshots: 480 and 960 wide copies
export const workImg = (src) => ({
  src: webp(src, 960),
  srcSet: `${webp(src, 480)} 480w, ${webp(src, 960)} 960w`,
});
