// The sign-in popup (OpenRouter or TensorPass) comes back to this page, which hands the
// result to the page that opened it and closes itself.
import { finishSignIn } from '@tensorpass/aiconnect/callback'

finishSignIn()
