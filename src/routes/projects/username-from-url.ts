export function usernameFromUrl(url: string) {
  return url.replace(/\/+$/, '').split('/').pop() ?? ''
}
