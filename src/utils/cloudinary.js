// utils/cloudinary.js
const CLOUD_NAME = "ysgi0jed";

export function cld(publicId, { width, quality = "auto" } = {}) {
  const transforms = [`f_auto`, `q_${quality}`];
  if (width) transforms.push(`w_${width}`);
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms.join(",")}/${publicId}`;
}