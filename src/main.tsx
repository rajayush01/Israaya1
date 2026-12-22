import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'framer-motion'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import '@fontsource/dm-sans/latin-400.css'
import './index.css'
import { installImageFallback } from './lib/img'
import { installMediaLoader } from './lib/mediaLoader'
import App from './App.tsx'

installImageFallback()
installMediaLoader()

// Open connections to the image hosts early so the first photos start downloading sooner.
for (const href of ['https://wsrv.nl', 'https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev']) {
  const link = document.createElement('link')
  link.rel = 'preconnect'
  link.href = href
  link.crossOrigin = ''
  document.head.appendChild(link)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LazyMotion features={domAnimation}>
        <App />
      </LazyMotion>
    </BrowserRouter>
  </StrictMode>,
)
