import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { PRERENDER_META_NAME, normalizeRoutePath } from '@/seo'
import './index.css'
import App from './App.tsx'

const rootElement = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

const prerenderedRoute = document
  .querySelector(`meta[name="${PRERENDER_META_NAME}"]`)
  ?.getAttribute('content')
const currentRoute = normalizeRoutePath(window.location.pathname)
const canHydrate =
  rootElement.hasChildNodes() &&
  Boolean(prerenderedRoute) &&
  prerenderedRoute!.toLowerCase() === currentRoute.toLowerCase()

if (canHydrate) {
  hydrateRoot(rootElement, app)
} else {
  rootElement.replaceChildren()
  createRoot(rootElement).render(app)
}
