export const MAX_MENTOR_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_MENTOR_PHOTO_MIMES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp'
]);

const EXT_TO_MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp'
};

const MIME_TO_EXT: Record<string, '.jpg' | '.png' | '.webp'> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp'
};

/**
 * Validates mentor avatar URLs: allows http/https URLs and single-slash relative paths
 * (such as /uploads/student-stories/...). Blocks javascript:, data:, vbscript:, and protocol-relative //.
 */
export function sanitizeMentorAvatarUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) {
    if (trimmed.startsWith('//')) return '';
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

/**
 * Validates a mentor photo file's MIME type, extension (when MIME is empty), and size (<= 5 MB).
 */
export function validateMentorPhotoFileMeta(file: {
  name?: string;
  type?: string;
  size?: number;
}): { ok: true; mimeType: string } | { ok: false; error: string } {
  const size = typeof file.size === 'number' ? file.size : 0;
  if (size <= 0) {
    return { ok: false, error: 'Selected image file is empty.' };
  }
  if (size > MAX_MENTOR_PHOTO_BYTES) {
    return {
      ok: false,
      error: 'Profile photo must be 5 MB or smaller. Please choose a smaller JPG, PNG, or WebP image.'
    };
  }

  let mimeType = String(file.type || '').trim().toLowerCase();
  if (!mimeType && file.name) {
    const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || '';
    mimeType = EXT_TO_MIME[ext] || '';
  }

  if (!ALLOWED_MENTOR_PHOTO_MIMES.has(mimeType)) {
    return {
      ok: false,
      error: 'Unsupported image format. Please upload a JPG, PNG, or WebP image.'
    };
  }

  return { ok: true, mimeType };
}

/**
 * Validates uploaded mentor image bytes using magic-byte signatures, MIME type, and 5 MB limit.
 */
export function validateMentorImageBytes(
  mimeType: string,
  bytes: Uint8Array
): { ok: true; ext: '.jpg' | '.png' | '.webp'; mimeType: string } | { ok: false; error: string } {
  const normalizedMime = String(mimeType || '').trim().toLowerCase();
  if (!ALLOWED_MENTOR_PHOTO_MIMES.has(normalizedMime)) {
    return {
      ok: false,
      error: 'Unsupported image format. Allowed formats: JPG, PNG, and WebP.'
    };
  }
  if (!bytes || bytes.length === 0) {
    return { ok: false, error: 'Uploaded image file is empty.' };
  }
  if (bytes.length > MAX_MENTOR_PHOTO_BYTES) {
    return {
      ok: false,
      error: 'Profile photo exceeds the 5 MB limit.'
    };
  }

  const isJpeg =
    bytes.length >= 3 &&
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff;

  const isPng =
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a;

  const isWebp =
    bytes.length >= 12 &&
    bytes[0] === 0x52 && // R
    bytes[1] === 0x49 && // I
    bytes[2] === 0x46 && // F
    bytes[3] === 0x46 && // F
    bytes[8] === 0x57 && // W
    bytes[9] === 0x45 && // E
    bytes[10] === 0x42 && // B
    bytes[11] === 0x50; // P

  if (
    (normalizedMime === 'image/jpeg' && isJpeg) ||
    (normalizedMime === 'image/png' && isPng) ||
    (normalizedMime === 'image/webp' && isWebp)
  ) {
    return {
      ok: true,
      ext: MIME_TO_EXT[normalizedMime],
      mimeType: normalizedMime
    };
  }

  return {
    ok: false,
    error: 'Image file content does not match the declared JPG, PNG, or WebP format.'
  };
}

/**
 * Resolves mentor avatar fields across avatarUrl, avatar_url, and photo_url aliases.
 * Distinguishes omitted fields from explicit clear (null or empty string).
 */
export function resolveMentorAvatarInput(body: Record<string, any> | null | undefined): {
  provided: boolean;
  avatarUrl: string;
  avatar_url: string | null;
} {
  if (!body || typeof body !== 'object') {
    return { provided: false, avatarUrl: '', avatar_url: null };
  }
  const hasAvatarUrl = Object.prototype.hasOwnProperty.call(body, 'avatarUrl') && body.avatarUrl !== undefined;
  const hasSnakeAvatar = Object.prototype.hasOwnProperty.call(body, 'avatar_url') && body.avatar_url !== undefined;
  const hasPhotoUrl = Object.prototype.hasOwnProperty.call(body, 'photo_url') && body.photo_url !== undefined;

  if (!hasAvatarUrl && !hasSnakeAvatar && !hasPhotoUrl) {
    return { provided: false, avatarUrl: '', avatar_url: null };
  }

  const raw = hasAvatarUrl
    ? body.avatarUrl
    : hasSnakeAvatar
      ? body.avatar_url
      : body.photo_url;

  const clean = raw === null ? '' : sanitizeMentorAvatarUrl(raw);
  return {
    provided: true,
    avatarUrl: clean,
    avatar_url: clean || null
  };
}
