import IP from '@/lib/native/IP';

/** A stored profile picture is an https URL or a path on the server. */
const resolveImageUrl = (image?: string | null): string | null => {
  if (!image) return null;
  return /^(https?:|data:)/i.test(image) ? image : `${IP}/${image.replace(/^\//, '')}`;
};

export default resolveImageUrl;
