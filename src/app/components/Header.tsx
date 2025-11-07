'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Building2, LogOut, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // ✅ Cek token saat load awal + dengarkan perubahan di localStorage
  useEffect(() => {
    const checkLogin = () => {
      const token = localStorage.getItem('token')
      setIsLoggedIn(!!token)
    }

    checkLogin() // cek pertama kali
    window.addEventListener('storage', checkLogin) // pantau perubahan antar tab

    // custom event biar bisa trigger manual
    window.addEventListener('loginStatusChanged', checkLogin)

    return () => {
      window.removeEventListener('storage', checkLogin)
      window.removeEventListener('loginStatusChanged', checkLogin)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLoggedIn(false)
    window.dispatchEvent(new Event('loginStatusChanged')) // update global state
    window.location.href = '/'
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-600">Renovi</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className={pathname === '/' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}>
              Home
            </Link>
            <Link href="/layanan" className={pathname === '/layanan' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}>
              Layanan
            </Link>
            <Link href="/portfolio" className={pathname === '/portfolio' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}>
              Portfolio
            </Link>
            <Link href="/tentang" className={pathname === '/tentang' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}>
              Tentang
            </Link>
            <Link href="/kontak" className={pathname === '/kontak' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}>
              Kontak
            </Link>

            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            ) : (
              <Link
                href="/login"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
