import { AccessToken } from 'livekit-server-sdk'
import { Hono } from 'hono'
import dotenv from 'dotenv'

dotenv.config()

const app = new Hono()

app.get('/token', (c) => {
  const room = c.req.query('room') || 'test-room'
  const username = c.req.query('username') || 'user'

  const at = new AccessToken(
    process.env.LIVEKIT_API_KEY!,
    process.env.LIVEKIT_API_SECRET!,
    {
      identity: username,
    }
  )

  at.addGrant({
    roomJoin: true,
    room: room,
    canPublish: true,
    canSubscribe: true,
  })

  return c.json({ token: at.toJwt() })
})

export default {
  port: 3000,
  fetch: app.fetch,
}