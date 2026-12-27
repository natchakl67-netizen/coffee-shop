import { Hono } from 'hono'
import { CoffeeService } from '../services/CoffeeService.ts'
import type { Coffee } from '../services/CoffeeService.ts'

const service = new CoffeeService()

// Controller: รับ request ตรวจข้อมูล เรียก service แล้วส่ง response
export const coffees = new Hono()
  .get('/', (c) => c.json(service.findAll()))

  .get('/:id', (c) => {
    const coffee = service.findById(Number(c.req.param('id')))
    if (!coffee) return c.json({ error: 'ไม่พบเมนู' }, 404)
    return c.json(coffee)
  })

  .post('/', async (c) => {
    const body = await c.req.json<Partial<Coffee>>()
    const { name, price, type } = body
    if (!name || typeof price !== 'number' || !type) {
      return c.json({ error: 'กรุณาส่ง name, price (ตัวเลข) และ type' }, 400)
    }
    return c.json(service.create({ ...body, name, price, type }), 201)
  })

  .patch('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    if (!service.findById(id)) return c.json({ error: 'ไม่พบเมนู' }, 404)
    const body = await c.req.json<Partial<Coffee>>()
    return c.json(service.update(id, body))
  })

  .delete('/:id', (c) => {
    if (!service.remove(Number(c.req.param('id')))) return c.json({ error: 'ไม่พบเมนู' }, 404)
    return c.body(null, 204)
  })
