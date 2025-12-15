import Link from 'next/link'
import ProductCard from '../components/ProductCard'
import { products } from '../lib/products'

export default function Home() {
  const featuredProducts = products.slice(0, 3)

  return (
    <div className="container mx-auto p-8">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to Our Shopping Store</h1>
        <p className="text-lg text-gray-600">Discover amazing products at great prices!</p>
        <Link href="/products" className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Shop Now
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}