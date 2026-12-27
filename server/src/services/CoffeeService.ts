export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

export type NewCoffee = Pick<Coffee, 'name' | 'price' | 'type'> &
  Partial<Pick<Coffee, 'description' | 'available'>>

// เมนูตั้งต้นชุดเดียวกับแลป 2 (src/coffee.ts) เพิ่ม description
const initialCoffees: Coffee[] = [
  { id: 1, name: 'Espresso', price: 50, type: 'hot', description: 'กาแฟเข้มข้นช็อตเดียว', available: true },
  { id: 2, name: 'Latte', price: 65, type: 'iced', description: 'เอสเปรสโซผสมนม', available: true },
  { id: 3, name: 'Mocha', price: 70, type: 'frappe', description: 'กาแฟช็อกโกแลตปั่น', available: false },
  { id: 4, name: 'Americano', price: 55, type: 'iced', description: 'เอสเปรสโซเติมน้ำเย็น', available: true },
  { id: 5, name: 'Cappuccino', price: 60, type: 'hot', description: 'เอสเปรสโซกับฟองนม', available: true },
]

// Model/Service: เก็บข้อมูลในหน่วยความจำ ไม่รู้จัก HTTP
export class CoffeeService {
  #coffees: Coffee[]
  #nextId: number

  constructor(coffees: Coffee[] = initialCoffees) {
    this.#coffees = coffees.map((item) => ({ ...item }))
    this.#nextId = Math.max(0, ...coffees.map((item) => item.id)) + 1
  }

  findAll(): Coffee[] {
    return this.#coffees
  }

  findById(id: number): Coffee | undefined {
    return this.#coffees.find((item) => item.id === id)
  }

  create(data: NewCoffee): Coffee {
    const coffee: Coffee = {
      id: this.#nextId++,
      name: data.name,
      price: data.price,
      type: data.type,
      description: data.description ?? '',
      available: data.available ?? true,
    }
    this.#coffees.push(coffee)
    return coffee
  }

  update(id: number, data: Partial<Coffee>): Coffee | undefined {
    const coffee = this.findById(id)
    if (!coffee) return undefined
    if (data.name !== undefined) coffee.name = data.name
    if (data.price !== undefined) coffee.price = data.price
    if (data.type !== undefined) coffee.type = data.type
    if (data.description !== undefined) coffee.description = data.description
    if (data.available !== undefined) coffee.available = data.available
    return coffee
  }

  remove(id: number): boolean {
    const index = this.#coffees.findIndex((item) => item.id === id)
    if (index === -1) return false
    this.#coffees.splice(index, 1)
    return true
  }
}
