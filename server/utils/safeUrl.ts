export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

/** Relative site path or http(s) URL. Rejects javascript:, data:, protocol-relative. */
export function isSafeImageUrl(value: string): boolean {
  if (!value) return true
  if (
    value.startsWith('/') &&
    !value.startsWith('//') &&
    !value.includes('\\') &&
    !value.includes('..')
  ) {
    return true
  }
  return isHttpUrl(value)
}

export function isSafeStorageObjectPath(path: string): boolean {
  if (!path || path.includes('..') || path.startsWith('/') || path.includes('\\')) {
    return false
  }
  return /^[a-zA-Z0-9/_-]+\.[A-Za-z0-9]+$/.test(path)
}

export function detectImageMime(
  data: Buffer,
): 'image/jpeg' | 'image/png' | 'image/webp' | null {
  if (data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) {
    return 'image/jpeg'
  }
  if (
    data.length >= 8 &&
    data[0] === 0x89 &&
    data[1] === 0x50 &&
    data[2] === 0x4e &&
    data[3] === 0x47 &&
    data[4] === 0x0d &&
    data[5] === 0x0a &&
    data[6] === 0x1a &&
    data[7] === 0x0a
  ) {
    return 'image/png'
  }
  if (
    data.length >= 12 &&
    data.toString('ascii', 0, 4) === 'RIFF' &&
    data.toString('ascii', 8, 12) === 'WEBP'
  ) {
    return 'image/webp'
  }
  return null
}
