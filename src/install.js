// Install-to-home-screen support.
// Android/Chrome/Edge fire `beforeinstallprompt`, which we keep to show our own button.
// iOS Safari has no prompt, so there we show short "Share → Add to Home Screen" instructions.
import { reactive } from 'vue'

const DISMISS_KEY = 'carodenie:install-dismissed'

const ua = navigator.userAgent
const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
// Only Safari can add to the home screen on older iOS; other iOS browsers show a hint to open Safari.
const isIOSSafari = isIOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua)

function standalone() {
  return window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true
}

export const install = reactive({
  deferred: null,
  isIOS,
  isIOSSafari,
  installed: standalone(),
  dismissed: localStorage.getItem(DISMISS_KEY) === '1',
})

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  install.deferred = e
})

window.addEventListener('appinstalled', () => {
  install.installed = true
  install.deferred = null
})

export async function promptInstall() {
  const e = install.deferred
  if (!e) return false
  e.prompt()
  const { outcome } = await e.userChoice
  install.deferred = null
  if (outcome === 'accepted') install.installed = true
  return outcome === 'accepted'
}

export function dismissInstall() {
  install.dismissed = true
  localStorage.setItem(DISMISS_KEY, '1')
}
