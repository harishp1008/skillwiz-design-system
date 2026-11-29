import type { MouseEvent } from 'react';

/**
 * Demo links on docs pages and stories point at "#". Clicking one should show the link's states,
 * not jump the page. Real links (SourceLinks to GitHub) are left alone.
 */
export function stopDemoLinks(event: MouseEvent) {
  const link = (event.target as Element).closest?.('a');
  if (link?.getAttribute('href')?.startsWith('#')) event.preventDefault();
}
