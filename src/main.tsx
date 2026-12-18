import '@fontsource-variable/outfit'
import '@fontsource/bowlby-one'
import '@fontsource/permanent-marker'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import 'lenis/dist/lenis.css'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
