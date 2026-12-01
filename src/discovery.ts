export const FOUND_KEY = 'merlin-found';
export const BASE_URL_KEY = 'merlin-base-url';

export function normalizePublicBase(value: string, fallback = ''): string | null {
  const candidate = value.trim() || fallback.trim();
  if (!candidate) return null;
  try {
    const url = new URL(candidate);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    if (url.username || url.password) return null;
    url.search = '';
    url.hash = '';
    if (!url.pathname.endsWith('/')) url.pathname += '/';
    return url.toString();
  } catch {
    return null;
  }
}

export function discoveryUrl(base: string, id: string, validIds: string[], fallback = ''): string | null {
  if (!validIds.includes(id)) return null;
  const normalized = normalizePublicBase(base, fallback);
  if (!normalized) return null;
  const url = new URL(normalized);
  url.searchParams.set('discover', id);
  return url.toString();
}

export function readFound(storage: Pick<Storage, 'getItem'>, validIds: string[]): string[] {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(FOUND_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((id): id is string => typeof id === 'string' && validIds.includes(id)))];
  } catch {
    return [];
  }
}

export function recordDiscovery(storage: Pick<Storage, 'getItem' | 'setItem'>, id: string, validIds: string[]) {
  const found = readFound(storage, validIds);
  if (!validIds.includes(id) || found.includes(id)) return { added: false, found };
  const next = [...found, id];
  storage.setItem(FOUND_KEY, JSON.stringify(next));
  return { added: true, found: next };
}
