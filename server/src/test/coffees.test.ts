import { describe, it, expect } from 'vitest'
import { app } from '../app.ts'

function sendJson(method: string, path: string, body: unknown) {
  return app.request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('/api/coffees', () => {
  it('GET คืนเมนูเป็น array', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(true)
  })

  it('สร้าง อ่าน แก้ไข และลบเมนูได้', async () => {
    const created = await sendJson('POST', '/api/coffees', { name: 'ชาเขียว', price: 50, type: 'iced' })
    expect(created.status).toBe(201)
    const coffee = await created.json()
    expect(coffee).toMatchObject({ description: '', available: true })

    const found = await app.request(`/api/coffees/${coffee.id}`)
    expect(found.status).toBe(200)

    const updated = await sendJson('PATCH', `/api/coffees/${coffee.id}`, { available: false })
    expect(updated.status).toBe(200)
    expect(await updated.json()).toMatchObject({ name: 'ชาเขียว', available: false })

    const deleted = await app.request(`/api/coffees/${coffee.id}`, { method: 'DELETE' })
    expect(deleted.status).toBe(204)
  })

  it('POST ข้อมูลไม่ครบได้ 400', async () => {
    const res = await sendJson('POST', '/api/coffees', { name: 'ไม่มีราคา' })
    expect(res.status).toBe(400)
    expect(await res.json()).toHaveProperty('error')
  })

  it('เมนูที่ไม่มีอยู่ได้ 404', async () => {
    expect((await app.request('/api/coffees/999')).status).toBe(404)
    expect((await sendJson('PATCH', '/api/coffees/999', { price: 1 })).status).toBe(404)
    expect((await app.request('/api/coffees/999', { method: 'DELETE' })).status).toBe(404)
  })
})
