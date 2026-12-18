import { isPlaceholder, mapLinks, phoneHref, siteConfig } from '@/config/site'
import type { Dict } from '@/content/uz'
import { getDict, locales } from '@/i18n'
import { normalize, type AssistantAction, type PreparedTopic } from './assistant-match'
import { telegramContactUrl } from './telegram'

type TopicId = keyof Dict['assistant']['topics']

/** Assistant texts without the topics (those go through prepareAssistantTopics). */
export function assistantText(t: Dict) {
  const { topics, ...text } = t.assistant
  void topics
  return text
}

/**
 * Builds the assistant's answers for one language on the server: fills the
 * {placeholders} from the rest of the dictionary and the site config, and
 * merges the keys of all languages, so a Russian question on the Uzbek page
 * still finds its (Uzbek) answer.
 */
export function prepareAssistantTopics(t: Dict): PreparedTopic[] {
  const telegram = telegramContactUrl()
  const instagram = isPlaceholder(siteConfig.instagramHandle)
    ? null
    : `@${siteConfig.instagramHandle}`
  const shown = (url: string | null) => (url ? url.replace(/^https?:\/\//, '') : t.ui.linkSoon)

  const values: Record<string, string> = {
    address: `${t.school.address1}, ${t.school.address2}`,
    hours: t.school.hours.map((h) => `${h.days}: ${h.time}`).join('\n'),
    phone: siteConfig.phone,
    telegram: shown(telegram),
    instagram: shown(instagram),
    steps: t.admission.steps.map((s, i) => `${i + 1}. ${s.title} — ${s.text}`).join('\n'),
    stages: t.programs.stages.map((s) => `• ${s.grades} — ${s.title}`).join('\n'),
    tracks: t.programs.tracks.map((x) => x.title).join(', '),
    programsNote: t.programs.note,
    mission: t.about.mission,
    values: t.philosophy.items.map((i) => i.title).join(', '),
    advantages: t.advantages.items.map((i) => `• ${i.title}`).join('\n'),
    teamNote: t.team.leaders.map((p) => p.role).join(', '),
    galleryNote: t.gallery.note,
  }
  const links: Record<string, string | null> = {
    '{map}': mapLinks(siteConfig.address).google,
    '{tel}': phoneHref(siteConfig.phone),
    '{telegram}': telegram,
  }
  const fill = (s: string) => s.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m).trim()

  const dicts = locales.map(getDict)
  return (Object.keys(t.assistant.topics) as TopicId[]).map((id) => {
    const topic = t.assistant.topics[id]
    const keys = new Set(
      dicts
        .flatMap((d) => d.assistant.topics[id].keys)
        .map((k) => normalize(k).trimEnd() + (k.trim().length <= 2 ? ' ' : ''))
    )
    const actions: AssistantAction[] = (topic.actions ?? []).flatMap((a) => {
      const href = a.href in links ? links[a.href] : a.href
      return href ? [{ label: a.label, href, external: /^https?:/.test(href) }] : []
    })
    return { id, keys: [...keys], answer: fill(topic.answer), actions, admin: !!topic.admin }
  })
}
