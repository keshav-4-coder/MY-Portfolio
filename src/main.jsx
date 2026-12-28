import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The build writes the page into index.html, so there is markup to take over. In dev there isn't.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
