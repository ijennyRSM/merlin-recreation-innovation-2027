const appBase = import.meta.env.BASE_URL;

export function appUrl(path: string) {
  return `${appBase}${path.replace(/^\/+/, '')}`;
}

export const assetUrl = appUrl;

export function routePath(pathname: string) {
  const basePath = new URL(appBase, window.location.origin).pathname;
  if (pathname === basePath || pathname === basePath.slice(0, -1)) return '/';
  if (pathname.startsWith(basePath)) return `/${pathname.slice(basePath.length)}`;
  return pathname;
}
