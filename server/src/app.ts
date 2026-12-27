import { Hono } from 'hono'
import { coffees } from './routes/coffees.ts'

export const app = new Hono().route('/api/coffees', coffees)

export type AppType = typeof app
