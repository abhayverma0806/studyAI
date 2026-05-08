import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { StudyProvider } from './context/StudyContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'

import { ThemeProvider } from './context/ThemeContext.jsx'
import { TTSProvider } from './context/TTSContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <TTSProvider>
        <ToastProvider>
          <StudyProvider>
            <App />
          </StudyProvider>
        </ToastProvider>
      </TTSProvider>
    </ThemeProvider>
  </StrictMode>,
)
