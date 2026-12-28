import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

let started = false
const start = () => {
  if (started) return
  started = true
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
}

// The page arrives with its content already in the HTML. Let the browser show
// it first (the second frame starts only after the first is drawn), then start
// the app; otherwise a phone shows nothing until all the code has run.
// Background tabs draw no frames, so there the app starts straight away; the
// timer is a safety net.
if (document.hidden) start()
else {
  requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(start, 0)))
  setTimeout(start, 1000)
}
