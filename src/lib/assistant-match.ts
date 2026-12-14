// Question matching for the site assistant. Runs in the browser: no AI
// service, no network. Topics come prepared from src/lib/assistant.ts.

export type AssistantAction = { label: string; href: string; external: boolean }

export type PreparedTopic = {
  id: string
  /** Normalized keys: " stem" (word start) or " word " (whole word). */
  keys: string[]
  answer: string
  actions: AssistantAction[]
  admin: boolean
}

const SMALL_TALK = new Set(['greeting', 'thanks'])

/** Lower case, ё → е, no apostrophes (o‘ = o' = o), words padded with spaces. */
export function normalize(text: string): string {
  const words = text
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/['‘’ʻʼ`´]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
  return ` ${words} `
}

/**
 * Topics whose keys occur in the question, most hits first, at most two.
 * Greetings and thanks count only when nothing else matched.
 */
export function matchTopics(question: string, topics: PreparedTopic[]): PreparedTopic[] {
  const text = normalize(question)
  const hits = topics
    .map((topic) => ({ topic, score: topic.keys.filter((k) => text.includes(k)).length }))
    .filter((h) => h.score > 0)
  const real = hits.filter((h) => !SMALL_TALK.has(h.topic.id))
  return (real.length ? real : hits)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((h) => h.topic)
}
