import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/sofia-sans-extra-condensed/200.css'
import '@fontsource/sofia-sans-extra-condensed/400.css'
import '@fontsource/barlow/400.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
