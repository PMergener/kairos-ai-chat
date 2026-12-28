import { AiConnect } from '@tensorpass/aiconnect'
import { AiChatPopup, AiConnectProvider } from '@tensorpass/aiconnect-react'
import '@tensorpass/aiconnect-react/styles.css'
import './chat.css'
import { ALLOWED_HOSTS, FEEDBACK_EMAIL, INSTRUCTIONS } from './instructions'
import { failuresPt, modulePt, pickerPt, questionPatternsPt, webPt } from './ptBR'

export type Language = 'en' | 'pt'
export type ChatProps = { open: boolean; onOpen: (open: boolean) => void; language: Language }

// The visitor's own AI account, or TensorPass's free answers, write the replies. The site
// holds no provider key and pays for no answer.
const client = new AiConnect({
  siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY || undefined,
  // A page that only finishes the sign in, so the popup never loads the whole site.
  signInCallback: '/sign-in/',
})

const portuguese = { messages: pickerPt, moduleMessages: modulePt, webMessages: webPt, failureMessages: failuresPt }

export default function ChatPopup({ open, onOpen, language }: ChatProps) {
  const t = (en: string, pt: string) => (language === 'pt' ? pt : en)
  return (
    <AiConnectProvider client={client} locale="en" {...(language === 'pt' ? portuguese : {})}>
      <AiChatPopup
        system={INSTRUCTIONS}
        open={open}
        onOpenChange={onOpen}
        hideLauncher
        title={t('Questions about Kairos', 'Dúvidas sobre o Kairos')}
        intro={t('What would you like to know about Kairos?', 'O que você quer saber sobre o Kairos?')}
        placeholder={t('Type your question', 'Escreva sua pergunta')}
        suggestions={[
          t('How does Kairos help me get started?', 'Como o Kairos me ajuda a começar?'),
          t('What if I forget to press stop?', 'E se eu esquecer de dar stop?'),
          t('What is different in the Windows app?', 'O que muda no app para Windows?'),
        ]}
        guards={{ allowedLinkHosts: ALLOWED_HOSTS, allowedEmails: [FEEDBACK_EMAIL], questionPatterns: questionPatternsPt }}
        footer={t(
          "AI can make mistakes and can't see your commitments. Avoid typing personal details.",
          'A IA pode errar e não vê os seus compromissos. Evite escrever dados pessoais.',
        )}
      />
    </AiConnectProvider>
  )
}
