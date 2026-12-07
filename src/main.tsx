import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/flatpack.css'
import './styles/site.css'
import App from './App'

// A tab opened before deployment may request a chunk from the previous build.
window.addEventListener('vite:preloadError', event => {
  const url = new URL(location.href)
  if (url.searchParams.has('fp-reloaded')) return
  event.preventDefault()
  url.searchParams.set('fp-reloaded', '1')
  location.replace(url)
})

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>,
)
