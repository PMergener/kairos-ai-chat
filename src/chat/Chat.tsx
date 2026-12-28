import { useEffect, useRef, useState, type ComponentType } from 'react'
import type { ChatProps, Language } from './ChatPopup'

/**
 * The "Ask AI" button. The chat is downloaded on the first click, so visitors who never
 * open it do not pay for its weight. It stays mounted after that, to keep the conversation.
 */
export function Chat({ language }: { language: Language }) {
  const [open, setOpen] = useState(false)
  const [Popup, setPopup] = useState<ComponentType<ChatProps> | null>(null)
  const [failed, setFailed] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const t = (en: string, pt: string) => (language === 'pt' ? pt : en)

  useEffect(() => {
    if (!open || Popup) return
    let current = true
    import('./ChatPopup').then(
      (m) => current && setPopup(() => m.default),
      () => current && setFailed(true),
    )
    return () => {
      current = false
    }
  }, [open, Popup])

  const change = (next: boolean) => {
    setOpen(next)
    // The button is ours, not the SDK's, so giving focus back to it is ours too.
    if (!next) button.current?.focus()
  }

  return (
    <>
      <button ref={button} type="button" className="ask" aria-expanded={open} onClick={() => change(!open)}>
        {t('Ask AI', 'Dúvidas')}
      </button>
      {Popup && <Popup open={open} onOpen={change} language={language} />}
      {open && !Popup && (
        <p role="status" className="status">
          {failed
            ? t("Couldn't open the chat right now. Check your connection and reload the page.", 'Não consegui abrir o chat agora. Confira a internet e recarregue a página.')
            : t('Opening the chat…', 'Abrindo o chat…')}
        </p>
      )}
    </>
  )
}
