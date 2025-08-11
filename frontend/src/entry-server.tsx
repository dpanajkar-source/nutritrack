import { renderToString } from 'react-dom/server'
import { PageShell } from './pages/_app/PageShell'
export { render }
function render(pageContext) {
  const { Page, pageProps } = pageContext
  const appHtml = renderToString(PageShell({ pageContext, children: Page(pageProps) }))
  return {
    documentHtml: `<!doctype html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/></head><body><div id="root">${appHtml}</div><script type="module" src="/src/entry-client.tsx"></script></body></html>`
  }
}