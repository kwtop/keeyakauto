import generatedPages from '../server/agent-markdown.generated.json';
import withdrawnGuides from '../src/data/withdrawnBuyingGuides.json';
import {negotiateMarkdown, type MarkdownPage, type MarkdownContext} from '../server/markdown-negotiation';

const pages: Record<string, MarkdownPage> = generatedPages;
const withdrawnPaths = new Set(withdrawnGuides.paths);

export const onRequest = async (context: MarkdownContext): Promise<Response> => {
  const url = new URL(context.request.url);
  let pathname: string;
  try { pathname = decodeURIComponent(url.pathname); } catch { return context.next(); }
  // A removed asset can remain in Pages' upstream cache after a deployment.
  // Reject withdrawn routes before the static fallback can serve an old body.
  const guidePath = pathname.replace(/^\/es(?=\/)/, '').replace(/\/?$/, '/');
  if (['GET', 'HEAD'].includes(context.request.method) && withdrawnPaths.has(guidePath)) {
    const notFoundUrl = new URL('/404.html', url);
    const page = await context.env.ASSETS.fetch(new Request(notFoundUrl, {headers: {Accept: 'text/html'}}));
    const headers = new Headers({'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', Vary: 'Accept'});
    if (context.request.method === 'HEAD') await page.body?.cancel();
    return new Response(context.request.method === 'HEAD' ? null : page.body, {status: 404, headers});
  }
  // These are implementation assets, not additional public document URLs.
  if (pathname === '/_agent-markdown' || pathname.startsWith('/_agent-markdown/')) {
    return new Response(context.request.method === 'HEAD' ? null : 'Not found', {status: 404, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
  }
  if (!['GET', 'HEAD'].includes(context.request.method) || /^\/(?:api|admin)(?:\/|$)/.test(pathname)) return context.next();
  const page = pages[url.pathname];
  if (!page) return context.next();
  return negotiateMarkdown(context, page);
};
