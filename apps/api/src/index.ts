import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { z } from 'zod'

const app = express()
const port = Number(process.env.PORT || 4001)
app.use(cors({ origin: process.env.WEB_ORIGIN || 'http://localhost:5180' }))
app.use(express.json({ limit: '1mb' }))

const matchSchema = z.object({
  url: z.string().url(),
  title: z.string().trim().max(160).optional(),
  source: z.enum(['dashboard', 'telegram']).default('dashboard')
})
function isYouTubeUrl(raw: string) {
  try {
    const u = new URL(raw)
    return ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtu.be'].includes(u.hostname)
  } catch { return false }
}
app.get('/health', (_req, res) => res.json({ ok: true, service: 'badminton-ai-coach-api', version: '1.0.0' }))
app.post('/matches', (req, res) => {
  const parsed = matchSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid match payload', details: parsed.error.flatten() })
  if (!isYouTubeUrl(parsed.data.url)) return res.status(400).json({ error: 'Only YouTube URLs are accepted in V1.' })
  return res.status(202).json({ accepted: true, status: 'queued', match: parsed.data, message: 'Match intake accepted. Persistent storage and AI processing are not enabled in V1.' })
})
app.post('/telegram/webhook', (req, res) => {
  const expected = process.env.TELEGRAM_WEBHOOK_SECRET
  if (expected && req.header('x-telegram-bot-api-secret-token') !== expected) return res.sendStatus(401)
  const message = req.body?.message
  const text = String(message?.text || message?.caption || '')
  const urls = text.match(/https?:\/\/[^\s]+/g) || []
  const youtube = urls.filter(isYouTubeUrl)
  if (youtube.length && process.env.TELEGRAM_BOT_TOKEN && message?.chat?.id) {
    const chatId = message.chat.id
    const reply = `🏸 Match link received!\\n${youtube.join('\\n')}\\n\\nIt has been accepted for your match library. AI analysis is not enabled yet in V1.`
    fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: chatId, text: reply })
    }).catch(err => console.error('Telegram reply failed:', err))
  }
  res.json({ ok: true, acceptedUrls: youtube.length, urls: youtube })
})
app.listen(port, () => console.log(`Badminton Coach API listening on http://localhost:${port}`))
