'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          Shopping Store
        </Link>
        <nav>
          <ul className="flex space-x-4">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/products" className="hover:underline">Products</Link></li>
            <li><Link href="/cart" className="hover:underline">Cart</Link></li>
            {isLoggedIn ? (
              <li><button onClick={handleLogout} className="hover:underline bg-transparent border-none text-white cursor-pointer p-0">Logout</button></li>
            ) : (
              <li><Link href="/login" className="hover:underline">Login</Link></li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}