import { siteConfig, isPlaceholder } from '@/config/site'
import type { Dict } from '@/content/uz'

export type AdmissionRequest = {
  parentName: string
  phone: string
  childName: string
  note: string
}

export function buildAdmissionMessage(
  r: AdmissionRequest,
  l: Dict['admission']['message']
): string {
  const lines = [l.greeting, '', `${l.parent}: ${r.parentName}`, `${l.phone}: ${r.phone}`]
  lines.push(`${l.child}: ${r.childName}`)
  if (r.note) lines.push(`${l.note}: ${r.note}`)
  lines.push('', l.via)
  return lines.join('\n')
}

export type TelegramTarget = { url: string; mode: 'chat' | 'share' }

/**
 * Telegram deep links (core.telegram.org/api/links):
 * - t.me/<username>?text=… opens a public user, bot or group chat with the
 *   text pre-typed in the input field. Nothing is sent until the parent
 *   presses "Send" in Telegram.
 * - t.me/share/url?url=…&text=… opens the chat picker; Telegram puts the url
 *   first, then the text. Used when no username is configured.
 * Invite links (t.me/+hash) accept no text, so they cannot carry the form.
 */
export function admissionTelegramLink(message: string): TelegramTarget {
  const username = siteConfig.telegram.username.replace(/^@/, '').trim()
  if (username) {
    return {
      url: `https://t.me/${username}?text=${encodeURIComponent(message)}`,
      mode: 'chat',
    }
  }
  return {
    url: `https://t.me/share/url?url=${encodeURIComponent(siteConfig.siteUrl)}&text=${encodeURIComponent(message)}`,
    mode: 'share',
  }
}

/** Link for the Telegram contact buttons; null while it is a placeholder. */
export function telegramContactUrl(): string | null {
  const group = siteConfig.telegram.groupUrl
  if (!isPlaceholder(group)) return group
  const username = siteConfig.telegram.username.replace(/^@/, '').trim()
  return username ? `https://t.me/${username}` : null
}

/**
 * Chat with the administrator (telegram.username), with `message` typed in.
 * Falls back to the contact link; null when no Telegram link is configured.
 */
export function adminChatLink(message?: string): string | null {
  const username = siteConfig.telegram.username.replace(/^@/, '').trim()
  if (!username) return telegramContactUrl()
  return `https://t.me/${username}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}
