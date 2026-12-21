// Keep in sync with images.remotePatterns in next.config.js. next/image throws on any
// other host, so one bad URL would break the page for everyone who sees it.
const ALLOWED_IMAGE_HOSTS = [
  "res.cloudinary.com",
  "avatars.githubusercontent.com",
  "lh3.googleusercontent.com",
];

export const isAllowedImageUrl = (value: unknown) => {
  if (typeof value !== "string") return false;

  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" && ALLOWED_IMAGE_HOSTS.includes(url.hostname)
    );
  } catch {
    return false;
  }
};
