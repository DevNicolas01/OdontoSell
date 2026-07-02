export interface UserProfile {
  id: string
  name: string
  email: string
  university: string
  phone: string
  createdAt: string
}

export interface Product {
  id: string
  title: string
  description: string
  price: number
  category: 'instrumentais' | 'consumiveis' | 'equipamentos' | 'livros' | 'outros'
  condition: 'new' | 'used'
  images: string[]
  ownerId: string
  ownerName: string
  ownerPhone: string
  createdAt: string
}

export type Category = Product['category']
export type Condition = Product['condition']
