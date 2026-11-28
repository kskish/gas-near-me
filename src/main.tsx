import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'react-magic-ui/style.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
