import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

const language = document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'pl'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App language={language} />
  </StrictMode>,
)
