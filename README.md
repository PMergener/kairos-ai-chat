# Kairos AI chat

An AI chat added to [Kairos](https://kairos-blush.vercel.app), a commitments and focus app made for people with ADHD, using [TensorPass AI Connect](https://github.com/tensorpass/aiconnect).

**Try it live:** open https://kairos-blush.vercel.app and click **Ask AI** at the top right. No sign in is needed for the first answers.

![The chat on Kairos answering "What if I forget to press stop on a task?"](docs/screenshot.png)

The Kairos repository is private. This one holds the chat on its own, in a small page, so the integration can be read and run. The code is adapted from the live site: names and comments are in English here, and the AI's instructions are an English version of the same text.

## What it does

- Answers questions about how Kairos works, in English and Portuguese.
- Runs on the visitor's own AI account or on TensorPass's free answers. The site holds no AI provider key.
- Never receives the visitor's commitments or history.

## Decisions

- **Loaded on the first click.** Visitors who never open the chat do not download it (`src/chat/Chat.tsx`).
- **A button in the top bar, not a floating one.** On Kairos, the bottom corner already holds the feedback button, and two round buttons would cover the cards on a phone.
- **Portuguese written by the site.** The SDK ships no Portuguese, so all four message sets are passed in (`src/chat/ptBR.ts`). A test fails if a new SDK version brings a text without a translation.
- **A tone that never scolds.** Forgetting to press stop is normal for the people Kairos is made for, and the instructions say so (`src/chat/instructions.ts`).
- **Honest limits.** The AI is told to say it does not know instead of inventing features, prices or dates.

## Run it

You need Node.js 22.12 or later.

```bash
npm install
npm run dev
```

For the free answers, copy `.env.example` to `.env.local` and add a site key from https://plan.tensorpass.app/sites. Without a key, the chat still works with AI Wallet or OpenRouter.

```bash
npm test
npm run build
```

## Not tested

Signing in with OpenRouter or TensorPass from start to finish, a real phone, and a screen reader.

## AI models

Claude Opus 5.6, through Claude Code: wrote the integration, the Portuguese texts, the tests and this README.
