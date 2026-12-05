/**
 * Validates outbound external URLs against an HTTPS-only allowlist of trusted hosts.
 * Prevents javascript:, data:, or untrusted open-redirect URLs from rendering.
 */
const ALLOWED_EXTERNAL_HOSTS = new Set([
  'clidemy.com',
  'www.clidemy.com',
  'www.youtube.com',
  'youtube.com',
  'www.youtube-nocookie.com',
  'youtu.be',
]);

export function getSafeExternalHttpsUrl(rawUrl, fallback = 'https://clidemy.com/') {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      return fallback;
    }
    if (!ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname.toLowerCase())) {
      return fallback;
    }
    return parsed.toString();
  } catch {
    return fallback;
  }
}
