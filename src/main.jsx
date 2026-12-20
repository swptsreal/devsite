import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import './index.css'
import { App } from './App.jsx'

const rootEl = document.getElementById('root')
const initialLocale =
  window.location.pathname === '/en' || window.location.pathname.startsWith('/en/')
    ? 'en'
    : 'vi'

const tree = (
  <StrictMode>
    <App initialLocale={initialLocale} />
  </StrictMode>
)

if (rootEl.hasChildNodes() && !rootEl.innerHTML.includes('<!--ssr-outlet-->')) {
  hydrateRoot(rootEl, tree)
} else {
  createRoot(rootEl).render(tree)
}
