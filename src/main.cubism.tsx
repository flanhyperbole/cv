import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Edition from './versions/cubism/Edition'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Edition />
  </StrictMode>,
)
