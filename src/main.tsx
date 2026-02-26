import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import './App.css'
import './index.css'
import App from './App.tsx'
import { ConferenceProvider } from './contexts/ConferenceContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConferenceProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ConferenceProvider>
  </StrictMode>,
)
