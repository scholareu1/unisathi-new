import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_MENTOR_PHOTO_BYTES,
  sanitizeMentorAvatarUrl,
  validateMentorPhotoFileMeta,
  validateMentorImageBytes,
  resolveMentorAvatarInput
} from './mentorAvatar';

test('sanitizeMentorAvatarUrl allows http(s) and single-slash relative paths, rejects unsafe schemes', () => {
  assert.equal(
    sanitizeMentorAvatarUrl('https://cdn.example.com/mentors/sarf.jpg'),
    'https://cdn.example.com/mentors/sarf.jpg'
  );
  assert.equal(
    sanitizeMentorAvatarUrl('/uploads/student-stories/mentor-avatar-123.jpg'),
    '/uploads/student-stories/mentor-avatar-123.jpg'
  );
  assert.equal(sanitizeMentorAvatarUrl('  '), '');
  assert.equal(sanitizeMentorAvatarUrl(null), '');
  assert.equal(sanitizeMentorAvatarUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeMentorAvatarUrl('data:image/svg+xml;base64,PHN2Zz4='), '');
  assert.equal(sanitizeMentorAvatarUrl('//evil.example.com/x.png'), '');
});

test('validateMentorPhotoFileMeta accepts JPG, PNG, WebP up to 5 MB and rejects others', () => {
  assert.deepEqual(
    validateMentorPhotoFileMeta({ name: 'a.jpg', type: 'image/jpeg', size: 1024 }),
    { ok: true, mimeType: 'image/jpeg' }
  );
  assert.deepEqual(
    validateMentorPhotoFileMeta({ name: 'a.png', type: 'image/png', size: MAX_MENTOR_PHOTO_BYTES }),
    { ok: true, mimeType: 'image/png' }
  );
  assert.deepEqual(
    validateMentorPhotoFileMeta({ name: 'a.webp', type: '', size: 2048 }),
    { ok: true, mimeType: 'image/webp' }
  );

  const oversized = validateMentorPhotoFileMeta({
    name: 'big.jpg',
    type: 'image/jpeg',
    size: MAX_MENTOR_PHOTO_BYTES + 1
  });
  assert.equal(oversized.ok, false);

  const gif = validateMentorPhotoFileMeta({ name: 'anim.gif', type: 'image/gif', size: 1024 });
  assert.equal(gif.ok, false);

  const svg = validateMentorPhotoFileMeta({ name: 'icon.svg', type: 'image/svg+xml', size: 1024 });
  assert.equal(svg.ok, false);

  const empty = validateMentorPhotoFileMeta({ name: 'empty.png', type: 'image/png', size: 0 });
  assert.equal(empty.ok, false);
});

test('validateMentorImageBytes enforces magic bytes for JPEG, PNG, and WebP', () => {
  const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10]);
  assert.deepEqual(validateMentorImageBytes('image/jpeg', jpeg), {
    ok: true,
    ext: '.jpg',
    mimeType: 'image/jpeg'
  });

  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
  assert.deepEqual(validateMentorImageBytes('image/png', png), {
    ok: true,
    ext: '.png',
    mimeType: 'image/png'
  });

  const webp = new Uint8Array([
    0x52, 0x49, 0x46, 0x46, // RIFF
    0x24, 0x00, 0x00, 0x00, // size
    0x57, 0x45, 0x42, 0x50 // WEBP
  ]);
  assert.deepEqual(validateMentorImageBytes('image/webp', webp), {
    ok: true,
    ext: '.webp',
    mimeType: 'image/webp'
  });

  const spoofedPng = new Uint8Array([0x3c, 0x73, 0x76, 0x67, 0x20, 0x78, 0x6d, 0x6c]);
  assert.equal(validateMentorImageBytes('image/png', spoofedPng).ok, false);
  assert.equal(validateMentorImageBytes('image/jpeg', png).ok, false);
});

test('resolveMentorAvatarInput handles aliases and explicit clearing to null', () => {
  assert.deepEqual(resolveMentorAvatarInput({ name: 'Sarfaraj' }), {
    provided: false,
    avatarUrl: '',
    avatar_url: null
  });
  assert.deepEqual(resolveMentorAvatarInput({ avatarUrl: '/uploads/student-stories/m1.png' }), {
    provided: true,
    avatarUrl: '/uploads/student-stories/m1.png',
    avatar_url: '/uploads/student-stories/m1.png'
  });
  assert.deepEqual(resolveMentorAvatarInput({ photo_url: 'https://example.com/p.jpg' }), {
    provided: true,
    avatarUrl: 'https://example.com/p.jpg',
    avatar_url: 'https://example.com/p.jpg'
  });
  assert.deepEqual(resolveMentorAvatarInput({ avatar_url: null }), {
    provided: true,
    avatarUrl: '',
    avatar_url: null
  });
  assert.deepEqual(resolveMentorAvatarInput({ avatarUrl: '' }), {
    provided: true,
    avatarUrl: '',
    avatar_url: null
  });
});
