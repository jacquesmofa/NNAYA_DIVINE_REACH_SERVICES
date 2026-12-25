/** Site files (public/…) work both on the live domain and on the preview address (…/NNAYA_DIVINE_REACH_SERVICES/). */
export const withBase = (path: string) =>
  path.startsWith('/') && !path.startsWith('//') ? `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}` : path;
