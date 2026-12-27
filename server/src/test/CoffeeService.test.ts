import { beforeEach, describe, expect, it } from 'vitest'
import { CoffeeService } from '../services/CoffeeService.ts'

describe('CoffeeService', () => {
  let service: CoffeeService

  beforeEach(() => {
    service = new CoffeeService()
  })

  it('findAll คืนเมนูตั้งต้น 5 รายการ', () => {
    expect(service.findAll()).toHaveLength(5)
  })

  it('findById คืนเมนูที่ตรงกับ id', () => {
    expect(service.findById(2)?.name).toBe('Latte')
  })

  it('create เพิ่มเมนูพร้อมค่าเริ่มต้น', () => {
    const coffee = service.create({ name: 'ชาเขียว', price: 50, type: 'iced' })
    expect(coffee).toMatchObject({ id: 6, description: '', available: true })
  })

  it('update แก้เฉพาะฟิลด์ที่ส่งมา', () => {
    expect(service.update(1, { available: false })).toMatchObject({ name: 'Espresso', available: false })
  })

  it('remove ลบเมนูได้ครั้งเดียว', () => {
    expect(service.remove(1)).toBe(true)
    expect(service.remove(1)).toBe(false)
  })

  it('id ที่ไม่มีอยู่คืน undefined', () => {
    expect(service.findById(999)).toBeUndefined()
    expect(service.update(999, { price: 1 })).toBeUndefined()
  })
})
