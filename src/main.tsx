import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Chat } from './chat/Chat'
import type { Language } from './chat/ChatPopup'
import './site.css'

function Site() {
  const [language, setLanguage] = useState<Language>('en')
  const pt = language === 'pt'
  useEffect(() => {
    document.documentElement.lang = pt ? 'pt-BR' : 'en'
  }, [pt])
  return (
    <>
      <header>
        <strong>kairos.</strong>
        <Chat language={language} />
        <button type="button" lang={pt ? 'en' : 'pt-BR'} onClick={() => setLanguage(pt ? 'en' : 'pt')}>
          {pt ? 'English' : 'Português'}
        </button>
      </header>
      <main>
        <h1>{pt ? 'Combine com você. O Kairos lembra.' : 'Make a deal with yourself. Kairos remembers.'}</h1>
        <p>
          {pt
            ? 'Esta página mostra só o chat. O Kairos completo está em '
            : 'This page shows the chat on its own. The full Kairos is at '}
          <a href="https://kairos-blush.vercel.app">kairos-blush.vercel.app</a>.
        </p>
      </main>
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Site />
  </StrictMode>,
)
