export function safeHttpUrl(value: string | undefined): string {
  if (!value) return '#'
  try {
    const url = new URL(value)
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      return url.toString()
    }
  } catch {
    return '#'
  }
  return '#'
}
