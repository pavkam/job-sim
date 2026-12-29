/**
 * Social networks read index.html without running the app, and most of them want the whole address of the picture. The app
 * doesn't know where it will stand, so the build is told: SITE_URL=https://example.org/job-shock npm run build
 */
import type { HtmlTagDescriptor, Plugin } from 'vite';
import { NAME } from '../../src/app/name.ts';

/** With one slash at the end, or nothing where no address was given. */
export function siteOf(given: string | undefined): string {
  if (!given) {
    return '';
  }
  const { protocol, href } = new URL(given);
  if (protocol !== 'https:' && protocol !== 'http:') {
    throw new Error(`SITE_URL has to begin with https://, and it is ${given}`);
  }
  return href.replace(/\/*$/, '/');
}

export function site(given: string | undefined): Plugin {
  const address = siteOf(given);
  return {
    name: 'site',
    transformIndexHtml: html => {
      const tags: HtmlTagDescriptor[] = address
        ? [
            { tag: 'link', attrs: { rel: 'canonical', href: address } },
            { tag: 'meta', attrs: { property: 'og:url', content: address } },
          ]
        : [];
      return { html: html.replaceAll('%SITE%', address || './').replaceAll('%NAME%', NAME), tags };
    },
  };
}
