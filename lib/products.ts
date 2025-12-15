export interface Product {
  id: number
  name: string
  price: number
  image: string
  description: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Laptop',
    price: 999,
    image: 'https://via.placeholder.com/300x200?text=Laptop',
    description: 'A powerful laptop for work and gaming.'
  },
  {
    id: 2,
    name: 'Smartphone',
    price: 699,
    image: 'https://via.placeholder.com/300x200?text=Smartphone',
    description: 'Latest smartphone with advanced features.'
  },
  {
    id: 3,
    name: 'Headphones',
    price: 199,
    image: 'https://via.placeholder.com/300x200?text=Headphones',
    description: 'High-quality wireless headphones.'
  },
  {
    id: 4,
    name: 'Tablet',
    price: 499,
    image: 'https://via.placeholder.com/300x200?text=Tablet',
    description: 'Portable tablet for entertainment and productivity.'
  },
]