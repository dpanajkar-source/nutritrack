import { hydrateRoot } from 'react-dom/client'
import { PageShell } from './pages/_app/PageShell'
import { route } from 'vite-plugin-ssr/client'
const { pageContextPromise } = route
pageContextPromise.then(({ pageContext }) => {
  const Page = pageContext.Page
  hydrateRoot(document.getElementById('root'), <PageShell pageContext={pageContext}><Page {...pageContext.pageProps} /></PageShell>)
})