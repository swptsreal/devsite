import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App.jsx'

export function render(locale = 'vi') {
  return renderToString(
    <StrictMode>
      <App initialLocale={locale} />
    </StrictMode>,
  )
}
